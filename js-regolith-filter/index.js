import { readFile, writeFile } from "node:fs/promises";
import { parse } from "jsonc-parser";

const defaultSettings = {
  foo: false,
};
const argParsed = process.argv[2] ? JSON.parse(process.argv[2]) : {};
const settings = Object.assign({}, defaultSettings, argParsed);
console.log("Settings:", settings);

for (const dir of ["BP", "RP"]) {
  const path = `${dir}/test.json`;
  const fileContent = await readFile(path, "utf-8");
  const data = parse(fileContent);
  data.foo = settings.foo;
  await writeFile(path, JSON.stringify(data, null, 2));
}
