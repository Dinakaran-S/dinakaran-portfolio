// Makes a smaller copy of a picture. Drawing it again also removes hidden details,
// such as the place where a photo was taken.
async function resize(bitmap, width) {
  const scale = Math.min(1, width / bitmap.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);

  // Safari can't make webp files and gives a png instead, so ask it for a jpg
  let blob = await new Promise((done) => canvas.toBlob(done, "image/webp", 0.82));
  if (blob?.type !== "image/webp") {
    blob = await new Promise((done) => canvas.toBlob(done, "image/jpeg", 0.85));
  }
  if (!blob) throw new Error("This picture is too large. Try a smaller one.");
  return blob;
}

function toBase64(blob) {
  return new Promise((done, fail) => {
    const reader = new FileReader();
    reader.onload = () => done(reader.result.split(",")[1]);
    reader.onerror = () => fail(new Error("Couldn't read this picture."));
    reader.readAsDataURL(blob);
  });
}

// Gets a picture ready to save. Returns { name, path, base64, url }
export async function preparePicture(file, { folder, width, ending = "" }) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("Couldn't open this file. Use a JPG, PNG or WebP picture.");
  }
  const blob = await resize(bitmap, width);
  bitmap.close();

  const words = file.name
    .replace(/\.[^.]*$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  // The time in the name keeps an old picture with the same name safe
  const time = Date.now().toString(36);
  const type = blob.type === "image/webp" ? "webp" : "jpg";
  const name = `${words || "picture"}-${time}${ending}.${type}`;

  return {
    name,
    path: `public/${folder}/${name}`,
    base64: await toBase64(blob),
    url: URL.createObjectURL(blob),
  };
}
