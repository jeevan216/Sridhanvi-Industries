# Run this inside your project folder (same place as index.html)
$base = "https://sridhanviindustries.vercel.app/images/"
$files = @(
 "Sridhanviindustrieslogo.jpg",
 "Katte_Banisa_A_product_image_of_potassium_nitrate_to_use_in_my_8139ea96-d2bd-40dc-9ed3-223050de7ad5.png",
 "2963356-dee75800.png",
 "3228952-802063b9.png",
 "4290014-bbaa806a.png",
 "WhatsAppImage2025-02-01at17.03.03_b2e94400.jpg",
 "3109912-61742709.png",
 "4465732-6c8ae3be.png",
 "4813885-8b9919c5.png",
 "3781677-2a032404.png"
)
New-Item -ItemType Directory -Force -Path "images" | Out-Null
foreach ($f in $files) {
  Invoke-WebRequest -Uri ($base + $f) -OutFile ("images\" + $f)
  Write-Host "Downloaded $f"
}
