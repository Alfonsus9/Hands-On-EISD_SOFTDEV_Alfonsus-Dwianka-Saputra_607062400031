const stokBuku = 4;

const antrianPeminjam = [
    "Alya",
    "Bima",
    "Citra",
    "Doni",
    "Eka",
    "Farah"
];

let sisaBuku = stokBuku;

console.log("=== Simulasi Peminjaman Buku Perpustakaan ===");
console.log(`Stok awal buku: ${sisaBuku}\n`);

for (let nama of antrianPeminjam) {
    if (sisaBuku > 0) {
        console.log(`${nama} berhasil meminjam buku`);
        sisaBuku--;
        console.log(`Sisa buku: ${sisaBuku}\n`);
    } else {
        console.log(`${nama} gagal meminjam buku (stok habis)`);
        console.log("\nBuku habis. Proses peminjaman dihentikan.");
        break;
    }
}

console.log("\n=== Simulasi Selesai ===");
