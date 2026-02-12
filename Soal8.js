const pesertaArray = [
    { nama: "Alya", status: "active", kategori: "Web", nilai: 85 },
    { nama: "Bima", status: "active", kategori: "Data", nilai: 75 },
    { nama: "Citra", status: "inactive", kategori: "Web", nilai: 90 },
    { nama: "Doni", status: "active", kategori: "Web", nilai: 95 },
    { nama: "Eka", status: "active", kategori: "Data", nilai: 80 }
];

const pesertaLanjut = pesertaArray
    .filter(p =>
        p.status === "active" &&
        p.kategori === "Web" &&
        p.nilai >= 80
    )
    .map(p => ({
        nama: p.nama,
        nilai: p.nilai
    }));

console.log("=== Peserta yang Memenuhi Syarat Kelas Lanjutan ===");
console.log(pesertaLanjut);
