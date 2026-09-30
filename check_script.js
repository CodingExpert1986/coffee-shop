const fs = require("fs");
const file = "script.js";
const buf = fs.readFileSync(file);
console.log("File size:", buf.length, "bytes");
console.log("First 3 bytes:", buf[0], buf[1], buf[2]);
console.log("Has BOM:", buf[0] === 239 && buf[1] === 187 && buf[2] === 191);
console.log(
  "Last 5 bytes:",
  buf[buf.length - 5],
  buf[buf.length - 4],
  buf[buf.length - 3],
  buf[buf.length - 2],
  buf[buf.length - 1],
);

let nullCount = 0;
for (let i = 0; i < buf.length; i++) {
  if (buf[i] === 0) nullCount++;
}
console.log("Null bytes:", nullCount);

try {
  new Function(buf.toString());
  console.log("Parses as valid JS: YES");
} catch (e) {
  console.log("Parses as valid JS: NO -", e.message);
}
