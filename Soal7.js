const pesertaArray = [
    ["Alya", "active", 85],
    ["Bima", "inactive", 90],
    ["Citra", "active", 70],
    ["Doni", "active", 95],
    ["Eka", "inactive", 60]
];

class Peserta {
    constructor(nama, status, nilaiSeleksi) {
        this._nama = nama;
        this._status = status;
        this._nilaiSeleksi = nilaiSeleksi;
    }

    get nama() {
        return this._nama;
    }

    get status() {
        return this._status;
    }

    get nilaiSeleksi() {
        return this._nilaiSeleksi;
    }
}

const pesertaObjects = pesertaArray.map(
    ([nama, status, nilaiSeleksi]) =>
        new Peserta(nama, status, nilaiSeleksi)
);

const pesertaTerpilih = pesertaObjects
    .filter(p => p.status === "active" && p.nilaiSeleksi >= 80)
    .map(p => ({
        nama: p.nama,
        nilai: p.nilaiSeleksi
    }));

console.log("=== Peserta Terpilih (Format Baru) ===");
console.log(pesertaTerpilih);
