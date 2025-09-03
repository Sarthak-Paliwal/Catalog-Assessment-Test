import fs from "fs";

function parseValue(base, valueStr) {
  return BigInt(parseInt(valueStr, parseInt(base, 10)));
}

function readTest(filename) {
  console.log(`\nReading: ${filename}`);
  const data = JSON.parse(fs.readFileSync(filename, "utf8"));
  const roots = [];

  for (const key of Object.keys(data)) {
    if (key !== "keys") {
      const { base, value } = data[key];
      const decimal = parseValue(base, value);
      roots.push(decimal);
    }
  }

  return { n: data.keys.n, k: data.keys.k, roots };
}

function computeConstant(test, a = 1n) {
  const m = test.k - 1;
  let product = 1n;

  for (let i = 0; i < m; i++) {
    product *= test.roots[i];
  }

  const sign = (m % 2 === 0) ? 1n : -1n;
  return a * sign * product;
}


const t1 = readTest("test1.json");
const t2 = readTest("test2.json");

console.log("\nRoots for test 1:", t1.roots);
console.log("Answer for test 1:", computeConstant(t1));

console.log("\nRoots for test2:", t2.roots);
console.log("Answer for test 2", computeConstant(t2));
