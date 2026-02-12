const studyGroups = [
    { nama: "Software Development", kuota: 20, terdaftar: 18 },
    { nama: "UI/UX Design", kuota: 15, terdaftar: 15 },
    { nama: "Technopreneur", kuota: 25, terdaftar: 10 },
    { nama: "Intelligence System", kuota: 10, terdaftar: 10 }
];

function cekKetersediaan(data) {
    let tersedia = [];
    let penuh = [];

    for (let i = 0; i < data.length; i++) {
        if (data[i].terdaftar < data[i].kuota) {
            tersedia.push(data[i].nama);
        } else {
            penuh.push(data[i].nama);
        }
    }
    
    console.log("Study Group Masih Tersedia:");
    console.log(tersedia);

    console.log("\nStudy Group Sudah Penuh:");
    console.log(penuh);
}

cekKetersediaan(studyGroups);
