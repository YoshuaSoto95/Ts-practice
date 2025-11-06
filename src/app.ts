// app.ts
import { sum, sub, mult, div } from "./utils/calc";
import { greet } from "./utils/message";
import { readFile, writeFile } from "./module/filesystem";
import { soldiersList } from "./module/soldiersList";
import { newSoldiersList } from "./module/enlist";

async function main() {
  console.log(sum(1, 2));
  console.log(sub(1, 2));
  console.log(mult(1, 2));
  console.log(div(1, 2));

  console.log(greet("Dann"));
  console.log("Hello world from App.ts!");
  console.log("Ready to refresh");

  const text = await readFile(); // 👈 aquí esperas el resultado

  console.log("Leyendo el Json");
  const data = await writeFile();

  console.log("Leyendo el Json de Soldados");
  const soldiers = await soldiersList();

  console.log(
    "Leyendo nueva lista de soldados desde un archivo TS de un array con objetos"
  );
  const newList = newSoldiersList();
  newList.forEach((soldier) =>
    console.log(`
    Name: ${soldier.name}
    Rank: ${soldier.Rank}
    Army: ${soldier.army}
    Loyality: ${soldier.loyality}
    `)
  );

  console.log("Ready to refresh");
}

main().catch(console.error);
