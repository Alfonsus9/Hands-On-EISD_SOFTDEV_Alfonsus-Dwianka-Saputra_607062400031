const studyGroups = [
    { nama: "Web Development Dasar", peserta: 18 },
    { nama: "Logic & Algorithm", peserta: 15 },
    { nama: "Frontend Fundamental", peserta: 10 },
    { nama: "Backend Introduction", peserta: 10 }
];

let totalPeserta = 0;

for (let i = 0; i < studyGroups.length; i++) {
    console.log(studyGroups[i].nama + ": " + studyGroups[i].peserta + " peserta");
    totalPeserta += studyGroups[i].peserta;
}

let rataRata = totalPeserta / studyGroups.length;

console.log("\nTotal seluruh peserta:", totalPeserta);
console.log("Rata-rata peserta per Study Group:", rataRata.toFixed(2));
