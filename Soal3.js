const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function cekStatusPendaftaran(kuota, terdaftar) {
    let status;

    if (terdaftar < kuota - 3) {
        status = "Pendaftaran diterima";
    } else if (terdaftar >= kuota - 3 && terdaftar < kuota) {
        status = "Hampir penuh";
    } else if (terdaftar === kuota) {
        status = "Pendaftaran ditutup";
    } else {
        status = "Pendaftaran ditolak";
    }

    console.log("Kuota Maksimal:", kuota);
    console.log("Jumlah Terdaftar:", terdaftar);
    console.log("Status Pendaftaran:", status);
}

rl.question("Masukkan kuota maksimal: ", (kuotaInput) => {
    const kuota = parseInt(kuotaInput);

    rl.question("Masukkan jumlah peserta terdaftar: ", (terdaftarInput) => {
        const terdaftar = parseInt(terdaftarInput);

        cekStatusPendaftaran(kuota, terdaftar);

        rl.close();
    });
});
