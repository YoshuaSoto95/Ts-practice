import fs from "node:fs/promises";

export async function soldiersList() {
  try {
    const text = await fs.readFile("./src/module/soldiers.json", "utf-8");
    if (text) {
      console.log(text);
    }
  } catch (error) {
    console.error(error);
  }
}
