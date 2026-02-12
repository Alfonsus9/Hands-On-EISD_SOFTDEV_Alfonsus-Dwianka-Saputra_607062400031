function validasiPendaftaran(nama, email, divisi, jumlahTerdaftar) {
    let valid = true;

    if (typeof nama !== "string" || nama.trim() === "") {
        valid = false;
    }

    if (typeof email !== "string" || email.trim() === "" || !email.includes("@")) {
        valid = false;
    }

    if (typeof divisi !== "string" || divisi.trim() === "") {
        valid = false;
    }

    if (typeof jumlahTerdaftar !== "number" || isNaN(jumlahTerdaftar) || jumlahTerdaftar < 1) {
        valid = false;
    }

    if (valid) {
        console.log("Data valid");
    } else {
        console.log("Data tidak valid");
    }
}