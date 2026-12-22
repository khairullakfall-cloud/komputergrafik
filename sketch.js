// Variabel posisi, sudut, skala, cermin, dan kemiringan
let posX = 400;
let posY = 250;
let kecepatanGeser = 6;

let sudut = 0;        // dalam derajat (karena pakai angleMode(DEGREES))
let skala = 1.0;      // 1.0 = ukuran normal
let cerminX = 1;      // 1 = normal, -1 = terbalik horizontal (sumbu X lokal)
let miringX = 0;      // efek shearing horizontal

function setup() {
  createCanvas(800, 500);
  angleMode(DEGREES);
}

function draw() {
  // Latar belakang gelap modern bernuansa navy-abu agar kontras dengan objek
  background(22, 27, 38);

  // 1. Tangkap input tombol yang ditekan terus-menerus (W, A, S, D, +, -)
  cekTombolTahan();

  // 2. Gambar pesawat dengan seluruh transformasi geometrinya
  push();
  translate(posX, posY);        // Translasi: geser posisi objek
  rotate(sudut);               // Rotasi: putar objek
  scale(skala * cerminX, skala);// Scaling + Refleksi horizontal
  shearX(miringX);              // Shearing: efek kemiringan

  gambarPesawatSederhana();
  pop();

  // 3. Tampilkan info status & panduan tombol di pojok layar
  tampilkanInfo();
}

function gambarPesawatSederhana() {
  // Badan pesawat (persegi panjang horizontal)
  fill(126, 206, 173); // hijau lembut
  stroke(230, 240, 236);
  strokeWeight(2);
  rectMode(CENTER);
  rect(0, 0, 140, 28, 6);

  // Hidung pesawat (segitiga di sisi kanan)
  fill(167, 139, 250); // ungu lembut
  triangle(70, -18, 70, 18, 115, 0);

  // Sayap utama atas & bawah (segitiga)
  fill(126, 206, 173);
  triangle(-25, -14, 25, -14, -45, -75);
  triangle(-25, 14, 25, 14, -45, 75);

  // Ekor belakang (segitiga kecil di kiri)
  fill(167, 139, 250);
  triangle(-70, -14, -42, -14, -85, -45);
  triangle(-70, 14, -42, 14, -85, 45);

  // Jendela kokpit kecil agar arah depan-belakang & cermin mudah terlihat
  fill(22, 27, 38);
  noStroke();
  ellipse(35, 0, 22, 10);
}

function cekTombolTahan() {
  // W, A, S, D -> Translasi (menggeser objek)
  if (keyIsDown(87)) posY -= kecepatanGeser; // W (atas)
  if (keyIsDown(83)) posY += kecepatanGeser; // S (bawah)
  if (keyIsDown(65)) posX -= kecepatanGeser; // A (kiri)
  if (keyIsDown(68)) posX += kecepatanGeser; // D (kanan)

  // + (kode 187 atau 107) -> Memperbesar objek
  if (keyIsDown(187) || keyIsDown(107)) {
    skala = min(skala + 0.02, 3.0);
  }

  // - (kode 189 atau 109) -> Memperkecil objek
  if (keyIsDown(189) || keyIsDown(109)) {
    skala = max(skala - 0.02, 0.3);
  }
}

// Dijalankan sekali setiap satu kali tekan tombol
function keyPressed() {
  // R -> Memutar objek sebesar 15 derajat
  if (key === 'r' || key === 'R') {
    sudut += 15;
  }

  // X -> Mencerminkan objek secara horizontal
  if (key === 'x' || key === 'X') {
    cerminX *= -1;
  }

  // H -> Memberikan efek kemiringan (shearing)
  if (key === 'h' || key === 'H') {
    miringX += 5;
    if (miringX > 35) {
      miringX = -35; // reset ke sisi lain jika terlalu miring
    }
  }
}

function tampilkanInfo() {
  fill(210, 218, 228);
  noStroke();
  textSize(13);
  text(
    "W/A/S/D: Geser | R: Putar | +/-: Ukuran | X: Cermin Horizontal | H: Miring (Shear)",
    16,
    24
  );
  textSize(12);
  fill(155, 166, 182);
  text(
    `Posisi: (${int(posX)}, ${int(posY)}) | Sudut: ${sudut}° | Skala: ${skala.toFixed(2)}x | Cermin: ${cerminX === -1 ? "Ya" : "Tidak"} | Miring: ${miringX}°`,
    16,
    44
  );
}