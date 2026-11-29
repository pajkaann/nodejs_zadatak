import { ucitajZadatke, spremiZadatke } from "./pohrana.js";

const UPUTA = "Korištenje: node glavni.js <dodaj|popis|gotovo> [naslov | broj]";

function prekini(poruka) {
  console.error(poruka);
  process.exit(1);
}

const [naredba, vrijednost] = process.argv.slice(2);

try {
  switch (naredba) {
    case "dodaj": {
      if (vrijednost === undefined || vrijednost.trim() === "") {
        prekini("Pogreška: nedostaje naslov zadatka.\n" + UPUTA);
      }

      const zadaci = await ucitajZadatke();

      let najveciId = 0;
      for (const zadatak of zadaci) {
        if (zadatak.id > najveciId) {
          najveciId = zadatak.id;
        }
      }

      zadaci.push({ id: najveciId + 1, naslov: vrijednost, gotovo: false });
      await spremiZadatke(zadaci);

      console.log(`Dodan zadatak ${najveciId + 1}: ${vrijednost}`);
      break;
    }

    case "popis": {
      const zadaci = await ucitajZadatke();

      if (zadaci.length === 0) {
        console.log("Nema zadataka.");
      }

      for (const zadatak of zadaci) {
        let oznaka = " ";
        if (zadatak.gotovo) {
          oznaka = "x";
        }
        console.log(`${zadatak.id}. [${oznaka}] ${zadatak.naslov}`);
      }
      break;
    }

    case "gotovo": {
      const id = Number(vrijednost);

      if (vrijednost === undefined || !Number.isInteger(id)) {
        prekini("Pogreška: id mora biti cijeli broj.\n" + UPUTA);
      }

      const zadaci = await ucitajZadatke();
      const pronadeni = zadaci.filter((zadatak) => zadatak.id === id);

      if (pronadeni.length === 0) {
        prekini(`Pogreška: zadatak s brojem ${id} ne postoji.`);
      }

      pronadeni[0].gotovo = true;
      await spremiZadatke(zadaci);

      console.log(`Zadatak ${id} označen kao gotov.`);
      break;
    }

    default:
      prekini(`Pogreška: nepoznata naredba: ${naredba}\n` + UPUTA);
  }
} catch (pogreska) {
  prekini(`Pogreška: ${pogreska.message}`);
}
