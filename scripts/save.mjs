import { readFile, writeFile } from "node:fs/promises";

// Saves the data only if something other than the date changed
export async function saveIfChanged(file, data) {
  const withoutDate = (value) => JSON.stringify({ ...value, updated: "" });
  const old = JSON.parse(await readFile(file, "utf8"));

  if (withoutDate(old) === withoutDate(data)) return false;
  await writeFile(file, JSON.stringify(data, null, 2) + "\n");
  return true;
}
