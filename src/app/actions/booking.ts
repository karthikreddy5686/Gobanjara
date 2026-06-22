"use server";

import { auth } from "@/auth";
import { db } from "@/lib/db";

export async function createBookingAction(formData: {
  tourPackageId: string;
  travelDate: string;
  numberOfPeople: number;
  totalPrice: number;
}) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { error: "You must be logged in to book a tour. Please login first." };
    }

    if (!formData.tourPackageId || !formData.travelDate || formData.numberOfPeople <= 0) {
      return { error: "Invalid booking request fields." };
    }

    const travelDate = new Date(formData.travelDate);
    if (isNaN(travelDate.getTime()) || travelDate < new Date()) {
      return { error: "Please choose a valid future travel date." };
    }

    const booking = await db.createBooking({
      userId: session.user.id,
      tourPackageId: formData.tourPackageId,
      travelDate,
      numberOfPeople: formData.numberOfPeople,
      totalPrice: formData.totalPrice,
    });

    return { success: true, booking };
  } catch (err: any) {
    console.error("Booking error:", err);
    return { error: "Failed to process reservation. Internal error." };
  }
}
