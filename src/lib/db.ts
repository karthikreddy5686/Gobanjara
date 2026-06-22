import { PrismaClient } from "@prisma/client";
import { INITIAL_TOURS, INITIAL_PRODUCTS, TourPackage, Product } from "./seed-data";

// Initialize Prisma Client safely for Prisma 7
let globalPrisma: PrismaClient | null = null;
const getPrisma = (): PrismaClient | null => {
  if (typeof window !== "undefined") return null; // Server-only
  
  // To support instant local running without PostgreSQL setup, we fall back to mock data
  // unless process.env.USE_DB is explicitly set to "true" (and DATABASE_URL is configured).
  if (process.env.USE_DB !== "true" || !process.env.DATABASE_URL) {
    return null;
  }

  if (!globalPrisma) {
    try {
      // Direct PostgreSQL connections in Prisma 7 require a driver adapter (e.g. pg Pool)
      const { Pool } = require("pg");
      const { PrismaPg } = require("@prisma/adapter-pg");
      
      const pool = new Pool({ connectionString: process.env.DATABASE_URL });
      const adapter = new PrismaPg(pool);
      globalPrisma = new PrismaClient({ adapter });
    } catch (err: any) {
      console.warn(
        "Prisma 7 initialization failed (make sure 'pg' and '@prisma/adapter-pg' are installed if USE_DB=true). " +
        "Falling back to mock database. Error: " + err.message
      );
      return null;
    }
  }
  return globalPrisma;
};

// In-Memory Database for local development fallback
class MockDatabase {
  users: any[] = [];
  tours: TourPackage[] = [...INITIAL_TOURS];
  products: Product[] = [...INITIAL_PRODUCTS];
  bookings: any[] = [];
  orders: any[] = [];

  constructor() {
    // Seed standard admin and test user if empty
    this.users.push({
      id: "user-admin",
      name: "Gobanjara Admin",
      email: "admin@gobanjara.in",
      password: "password123", // For testing simplicity
      role: "ADMIN"
    });
    this.users.push({
      id: "user-test",
      name: "John Doe",
      email: "john@example.com",
      password: "password123",
      role: "USER"
    });
  }

  // Users
  async findUserByEmail(email: string) {
    return this.users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
  }

  async createUser(data: any) {
    const newUser = {
      id: `user-${Date.now()}`,
      role: "USER",
      ...data,
      createdAt: new Date()
    };
    this.users.push(newUser);
    return newUser;
  }

  // Tours
  async getTours(filters?: { location?: string; minPrice?: number; maxPrice?: number; difficulty?: string }) {
    // Self-healing: if cached tours in memory lack new fields or have a different length, re-seed.
    if (this.tours.length !== INITIAL_TOURS.length || (this.tours.length > 0 && !this.tours[0].originalPrice)) {
      this.tours = [...INITIAL_TOURS];
    }
    let result = [...this.tours];
    if (filters) {
      if (filters.location) {
        const loc = filters.location.toLowerCase();
        result = result.filter(t => t.location.toLowerCase().includes(loc) || t.title.toLowerCase().includes(loc));
      }
      if (filters.minPrice !== undefined) {
        result = result.filter(t => t.pricePerPerson >= filters.minPrice!);
      }
      if (filters.maxPrice !== undefined) {
        result = result.filter(t => t.pricePerPerson <= filters.maxPrice!);
      }
      if (filters.difficulty) {
        result = result.filter(t => t.difficulty.toLowerCase() === filters.difficulty!.toLowerCase());
      }
    }
    return result;
  }

  async getTourById(id: string) {
    return this.tours.find(t => t.id === id) || null;
  }

  // Bookings
  async createBooking(data: { userId: string; tourPackageId: string; travelDate: Date; numberOfPeople: number; totalPrice: number }) {
    const tour = await this.getTourById(data.tourPackageId);
    if (!tour) throw new Error("Tour package not found");

    const newBooking = {
      id: `book-${Date.now()}`,
      status: "PENDING",
      paymentStatus: "UNPAID",
      createdAt: new Date(),
      ...data,
      tourPackage: tour
    };
    this.bookings.push(newBooking);
    return newBooking;
  }

  async getBookingsByUser(userId: string) {
    return this.bookings.filter(b => b.userId === userId);
  }

  // Products
  async getProducts(category?: string) {
    let result = [...this.products];
    if (category && category !== "ALL") {
      result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }
    return result;
  }

  async getProductById(id: string) {
    return this.products.find(p => p.id === id) || null;
  }

  // Orders
  async createOrder(data: { userId: string; totalPrice: number; items: { productId: string; quantity: number; price: number }[] }) {
    const newOrder = {
      id: `ord-${Date.now()}`,
      status: "PENDING",
      paymentStatus: "UNPAID",
      createdAt: new Date(),
      userId: data.userId,
      totalPrice: data.totalPrice,
      orderItems: data.items.map(item => ({
        id: `item-${Math.random().toString(36).substr(2, 9)}`,
        ...item,
        product: this.products.find(p => p.id === item.productId)
      }))
    };
    this.orders.push(newOrder);
    return newOrder;
  }

  async getOrdersByUser(userId: string) {
    return this.orders.filter(o => o.userId === userId);
  }
}

// Instantiate global mock database
let globalMockDb: MockDatabase;
if (typeof global !== "undefined") {
  const g = global as any;
  if (!g.mockDb) {
    g.mockDb = new MockDatabase();
  }
  globalMockDb = g.mockDb;
} else {
  globalMockDb = new MockDatabase();
}

// Unified Database Provider
export const db = {
  // Users
  async findUserByEmail(email: string) {
    const prisma = getPrisma();
    if (prisma) {
      try {
        return await prisma.user.findUnique({ where: { email } });
      } catch (err) {
        console.warn("Prisma failed, falling back to mock database:", err);
      }
    }
    return await globalMockDb.findUserByEmail(email);
  },

  async createUser(data: { name: string; email: string; password?: string; image?: string }) {
    const prisma = getPrisma();
    if (prisma) {
      try {
        return await prisma.user.create({ data });
      } catch (err) {
        console.warn("Prisma failed, falling back to mock database:", err);
      }
    }
    return await globalMockDb.createUser(data);
  },

  // Tours
  async getTours(filters?: { location?: string; minPrice?: number; maxPrice?: number; difficulty?: string }) {
    const prisma = getPrisma();
    if (prisma) {
      try {
        const where: any = {};
        if (filters?.location) {
          where.OR = [
            { location: { contains: filters.location, mode: "insensitive" } },
            { title: { contains: filters.location, mode: "insensitive" } }
          ];
        }
        if (filters?.difficulty) {
          where.difficulty = filters.difficulty;
        }
        if (filters?.minPrice !== undefined || filters?.maxPrice !== undefined) {
          where.pricePerPerson = {};
          if (filters.minPrice !== undefined) where.pricePerPerson.gte = filters.minPrice;
          if (filters.maxPrice !== undefined) where.pricePerPerson.lte = filters.maxPrice;
        }
        return await prisma.tourPackage.findMany({ where });
      } catch (err) {
        console.warn("Prisma failed, falling back to mock database:", err);
      }
    }
    return await globalMockDb.getTours(filters);
  },

  async getTourById(id: string) {
    const prisma = getPrisma();
    if (prisma) {
      try {
        return await prisma.tourPackage.findUnique({ where: { id } });
      } catch (err) {
        console.warn("Prisma failed, falling back to mock database:", err);
      }
    }
    return await globalMockDb.getTourById(id);
  },

  // Bookings
  async createBooking(data: { userId: string; tourPackageId: string; travelDate: Date; numberOfPeople: number; totalPrice: number }) {
    const prisma = getPrisma();
    if (prisma) {
      try {
        return await prisma.booking.create({
          data: {
            userId: data.userId,
            tourPackageId: data.tourPackageId,
            travelDate: data.travelDate,
            numberOfPeople: data.numberOfPeople,
            totalPrice: data.totalPrice
          },
          include: {
            tourPackage: true
          }
        });
      } catch (err) {
        console.warn("Prisma failed, falling back to mock database:", err);
      }
    }
    return await globalMockDb.createBooking(data);
  },

  async getBookingsByUser(userId: string) {
    const prisma = getPrisma();
    if (prisma) {
      try {
        return await prisma.booking.findMany({
          where: { userId },
          include: { tourPackage: true }
        });
      } catch (err) {
        console.warn("Prisma failed, falling back to mock database:", err);
      }
    }
    return await globalMockDb.getBookingsByUser(userId);
  },

  // Products
  async getProducts(category?: string) {
    const prisma = getPrisma();
    if (prisma) {
      try {
        const where: any = {};
        if (category && category !== "ALL") {
          where.category = category;
        }
        return await prisma.product.findMany({ where });
      } catch (err) {
        console.warn("Prisma failed, falling back to mock database:", err);
      }
    }
    return await globalMockDb.getProducts(category);
  },

  async getProductById(id: string) {
    const prisma = getPrisma();
    if (prisma) {
      try {
        return await prisma.product.findUnique({ where: { id } });
      } catch (err) {
        console.warn("Prisma failed, falling back to mock database:", err);
      }
    }
    return await globalMockDb.getProductById(id);
  },

  // Orders
  async createOrder(data: { userId: string; totalPrice: number; items: { productId: string; quantity: number; price: number }[] }) {
    const prisma = getPrisma();
    if (prisma) {
      try {
        return await prisma.order.create({
          data: {
            userId: data.userId,
            totalPrice: data.totalPrice,
            orderItems: {
              create: data.items.map(item => ({
                productId: item.productId,
                quantity: item.quantity,
                price: item.price
              }))
            }
          },
          include: {
            orderItems: {
              include: { product: true }
            }
          }
        });
      } catch (err) {
        console.warn("Prisma failed, falling back to mock database:", err);
      }
    }
    return await globalMockDb.createOrder(data);
  },

  async getOrdersByUser(userId: string) {
    const prisma = getPrisma();
    if (prisma) {
      try {
        return await prisma.order.findMany({
          where: { userId },
          include: {
            orderItems: {
              include: { product: true }
            }
          }
        });
      } catch (err) {
        console.warn("Prisma failed, falling back to mock database:", err);
      }
    }
    return await globalMockDb.getOrdersByUser(userId);
  }
};
