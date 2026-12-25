/* Qui si cambiano frase, foto e didascalie. Il resto non serve toccarlo. */
const WRAPPED = {

  // La frase finale. Scrivila tra gli apici rovesci: puoi andare a capo.
  // Fino a circa 200 caratteri sta bene su ogni telefono.
  fraseDiPhill: ``,
  firma: "Phill",

  // Foto riusate: slide del primo bacio e tappe della linea del tempo senza una foto propria
  fotoPrimoBacio: "05-unmese",
  fotoTappe: { primobacio: "05-unmese", insieme: "01-mano", dueanni: "21-tramonto", finale: "36-maschere" },
  // Foto che volano dentro il cuore finale
  fotoCuore: ["01-mano", "06-ascensore", "07-lungomare", "11-spiaggia", "21-tramonto", "24-palloncini", "26-trevi", "27-colosseo", "28-navona", "34-gardaland", "35-halloween", "36-maschere"],

  // Numero della slide in basso a destra, utile per le modifiche. false per toglierlo
  mostraNumeri: true,

  primoBacio: "2023-07-06",
  insieme: "2023-08-09",
  natale: "2026-12-25",

  /* Le foto compaiono in quest'ordine.
     file, file2: nomi in foto/ senza estensione; con file2 la schermata mostra due foto
     data:   momento generico, senza date precise
     anno, tappa: riga e nome nella linea del tempo, al massimo 4 per anno
     fuoco:  parte della foto da tenere visibile, orizzontale e verticale
     testo:  "alto" sposta la didascalia in cima
     intera: true mostra la foto in un riquadro invece che a tutto schermo
     taglio: proporzioni del riquadro, per esempio "4/5" */
  foto: {
    mano: { file: "01-mano", data: "un giorno d’estate", fuoco: "45% 50%", didascalia: "Le prime passeggiate mano nella mano." },
    scogli: { file: "02-scogli", data: "i primi tempi", fuoco: "50% 30%", intera: true, didascalia: "Una delle nostre prime uscite d’estate." },
    selfie: { file: "03-selfie-1", file2: "04-selfie-2", data: "i primi tempi", fuoco: "50% 25%", fuoco2: "50% 15%", didascalia: "Le prime foto serie. Più o meno." },
    unmese: { file: "05-unmese", data: "2023", intera: true, didascalia: "Il primo bacio finito in foto." },
    ascensore: { file: "06-ascensore", data: "i primi tempi", anno: "2023", tappa: "Ascensore", fuoco: "58% 50%", didascalia: "Appartamento di merda, foto stupenda." },
    lungomare: { file: "07-lungomare", data: "autunno 2023", anno: "2023", tappa: "Lungomare", fuoco: "68% 50%", didascalia: "Il primo autunno di baci sugli scogli." },
    controluce: { file: "08-controluce", data: "autunno 2023", taglio: "4/5", fuoco: "78% 50%", intera: true, didascalia: "Il primo abbraccio rubato al sole." },
    segreto: { file: "09-segreto", data: "mare d’inverno", fuoco: "14% 50%", didascalia: "Il primo bacio top secret. Non ci ha visto nessuno." },
    panino: { file: "10-panino", data: "primavera 2024", anno: "2024", tappa: "Panino", fuoco: "50% 60%", intera: true, didascalia: "Il primo panino in due. Eravamo timidini." },
    spiaggia: { file: "11-spiaggia", data: "estate 2024", anno: "2024", tappa: "Spiaggia", fuoco: "62% 50%", didascalia: "La prima estate passata così: a occhi chiusi." },
    ombrellone: { file: "12-ombrellone", data: "estate 2024", anno: "2024", tappa: "Mare", intera: true, didascalia: "Quel giorno avevamo un po di voglie, non siamo riusciti a trattenerci..." },
    unanno: { file: "13-unanno", data: "estate 2024", anno: "2024", tappa: "Specchio", fuoco: "100% 50%", didascalia: "Una delle prime volte che abbiamo fatto la doccia insieme." },
    notte: { file: "14-notte-1", file2: "15-notte-2", data: "di notte", fuoco: "50% 45%", fuoco2: "50% 45%", didascalia: "Le nostre uscite notturne, soli soletti." },
    linguacce: { file: "16-linguacce", data: "un giorno qualunque", intera: true, didascalia: "La prima gara di linguacce. Pareggio." },
    viola: { file: "17-viola", data: "estate 2025", anno: "2025", tappa: "Luce viola", taglio: "1/1", fuoco: "60% 50%", intera: true, didascalia: "Una foto per Potty: me l’hai chiesta tu, poi ti sei nascosta." },
    inposa: { file: "18-inposa", data: "primavera 2026", fuoco: "50% 60%", intera: true, didascalia: "Io in posa, tu che ridi." },
    divano: { file: "19-divano-1", file2: "20-divano-2", data: "primavera 2026", fuoco: "50% 50%", fuoco2: "50% 45%", didascalia: "Storte, vicinissime, perfette." },
    tramonto: { file: "21-tramonto", data: "al tramonto", testo: "alto", fuoco: "32% 50%", didascalia: "Il cielo ha fatto tutto questo per noi." },
    festa: { file: "22-festa-1", file2: "23-festa-2", data: "la festa", anno: "2026", tappa: "La festa", fuoco: "50% 60%", fuoco2: "50% 50%", didascalia: "Il tuo diciottesimo. Eri stupenda." },
    palloncini: { file: "24-palloncini", data: "la festa", fuoco: "70% 50%", didascalia: "Un arco di palloncini, e in mezzo noi." },
    filtro: { file: "25-filtro", data: "sotto l’ombrellone", fuoco: "50% 75%", intera: true, didascalia: "Filtro terribile. Bellissimi lo stesso." },
    trevi: { file: "26-trevi", data: "Roma, estate 2026", anno: "2026", tappa: "Roma", taglio: "4/5", fuoco: "68% 50%", intera: true, didascalia: "Fontana di Trevi, desiderio già esaudito." },
    colosseo: { file: "27-colosseo", data: "Roma, di notte", fuoco: "50% 50%", didascalia: "Il Colosseo acceso, e noi di più." },
    navona: { file: "28-navona", data: "Roma, ancora", fuoco: "50% 50%", didascalia: "Piazza Navona, massima serietà." },
    guancia: { file: "29-guancia", data: "luce d’oro", taglio: "1/1", fuoco: "32% 50%", intera: true, didascalia: "La Marlena ha fatto proprio una bella foto." },
    treanni: { file: "30-treanni", data: "estate 2026", fuoco: "50% 50%", intera: true, didascalia: "In due, su una sdraio sola." },
    agosto: { file: "31-agosto-1", file2: "32-agosto-2", data: "estate 2026", fuoco: "50% 62%", fuoco2: "50% 50%", didascalia: "L’estate, vista da vicinissimo." },
    bellezza: { file: "33-bellezza", data: "estate 2026", fuoco: "58% 50%", didascalia: "Le foto che nessuno può vedere sono le migliori." },
    gardaland: { file: "34-gardaland", data: "Gardaland", anno: "2026", tappa: "Gardaland", taglio: "4/5", fuoco: "65% 50%", intera: true, didascalia: "Sorrisi da montagne russe." },
    halloween: { file: "35-halloween", data: "Halloween", fuoco: "45% 50%", didascalia: "Uno scheletro e un angelo." },
    maschere: { file: "36-maschere", data: "dicembre 2026", fuoco: "50% 30%", intera: true, didascalia: "Maschere nere, parte seconda." }
  }
};
