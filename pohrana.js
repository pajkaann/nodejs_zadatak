import { readFile, writeFile } from "node:fs/promises";

const DATOTEKA = "zadaci.json";

export async function ucitajZadatke() {
  let tekst;

  try {
    tekst = await readFile(DATOTEKA, "utf-8");
  } catch (pogreska) {
    if (pogreska.code === "ENOENT") {
      // Prvo pokretanje: datoteka ne postoji, počinjemo s praznim popisom.
      return [];
    }
    throw pogreska;
  }

  let zadaci;

  try {
    zadaci = JSON.parse(tekst);
  } catch (pogreska) {
    throw new Error(`Datoteka ${DATOTEKA} nije ispravan JSON (${pogreska.message}).`);
  }

  if (!Array.isArray(zadaci)) {
    throw new Error(`Datoteka ${DATOTEKA} mora sadržavati polje zadataka.`);
  }

  return zadaci;
}

export async function spremiZadatke(zadaci) {
  await writeFile(DATOTEKA, JSON.stringify(zadaci, null, 2));
}
