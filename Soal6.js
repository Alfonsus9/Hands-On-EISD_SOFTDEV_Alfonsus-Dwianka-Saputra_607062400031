const daftarPeserta = [
    "Andi@gmail.com",
    "Budi@gmail.com",
    "Sari@gmail.com",
    "Andi@gmail.com",
    "Rina@gmail.com",
    "Budi@gmail.com"
];

function cekDuplikat(data) {
    const duplikat = new Set();

    data.forEach((email, index) => {
        if (data.indexOf(email) !== index) {
            duplikat.add(email);
        }
    });

    return duplikat;
}

const hasilDuplikat = cekDuplikat(daftarPeserta);
console.log(hasilDuplikat);
