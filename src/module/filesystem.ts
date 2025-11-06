import fs from "node:fs/promises";

async function readFile() {
  const text = await fs.readFile("./src/module/file.txt", "utf-8");
  console.log(text);
}

export async function writeFile() {
  try {
    const data = await fs.readFile("./src/module/data.json", "utf-8");
    const obj = JSON.parse(data);
    console.log(obj);
  } catch (error) {
    console.error(error);
  }
}

export { readFile };
