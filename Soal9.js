// simulasi proses dimana user input hampir bersamaan 

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const kuota = 3;
let sisaKuota = kuota;

const pendaftar = [];

console.log("=== SISTEM PENDAFTARAN STUDY GROUP ===");
console.log("Ketik nama peserta satu per satu");
console.log("Ketik 'stop' untuk memproses data\n");

function inputPeserta() {
    rl.question("Masukkan nama peserta: ", (nama) => {
        if (nama.toLowerCase() === "stop") {
            prosesPendaftaran();
            return;
        }

        if (!nama.trim()) {
            console.log(" Nama tidak boleh kosong\n");
            return inputPeserta();
        }

        pendaftar.push({
            nama: nama,
            status: "pending"
        });

        inputPeserta();
    });
}

function prosesPendaftaran() {
    const hasil = pendaftar.map(peserta => {
        if (sisaKuota > 0) {
            sisaKuota--;
            return {
                ...peserta,
                status: "accepted"
            };
        }

        return {
            ...peserta,
            status: "rejected"
        };
    });

    const diterima = hasil.filter(
        p => p.status === "accepted"
    );

    const ditolak = hasil.filter(
        p => p.status === "rejected"
    );

    console.log("\n=== HASIL PENDAFTARAN ===");
    console.log("Diterima:", diterima);
    console.log("Ditolak:", ditolak);

    rl.close();
}

inputPeserta();
