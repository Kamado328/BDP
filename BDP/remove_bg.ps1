Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap("e:\BDP\darth_vader.png")
$bmp.MakeTransparent([System.Drawing.Color]::White)
$bmp.Save("e:\BDP\darth_vader_transparent.png", [System.Drawing.Imaging.ImageFormat]::Png)
