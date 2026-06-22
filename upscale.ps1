Add-Type -AssemblyName System.Drawing
$images = @('monsoon', 'kerala', 'kashmir', 'couple', 'weekend')
foreach ($name in $images) {
    $srcPath = "c:\Gobanjara\public\images\categories\$name.jpg"
    $destPath = "c:\Gobanjara\public\images\categories\$name_uhd.jpg"
    $src = [System.Drawing.Image]::FromFile($srcPath)
    $w = $src.Width * 2
    $h = $src.Height * 2

    $bmp = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($bmp)

    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

    $g.DrawImage($src, 0, 0, $w, $h)
    $bmp.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    
    $g.Dispose()
    $bmp.Dispose()
    $src.Dispose()
    
    Write-Output "Successfully upscaled image $name to $($w)x$($h)"
    Remove-Item $srcPath -Force
    Rename-Item -Path $destPath -NewName $srcPath
}
