const fs = require('fs');

const bundlePath = process.argv[2];
const budget = Number(process.env.BUNDLE_SIZE_BUDGET_BYTES || 12 * 1024 * 1024);
const size = fs.statSync(bundlePath).size;

if (size > budget) {
  throw new Error(`Bundle budget exceeded: ${size} bytes (budget: ${budget} bytes).`);
}

process.stdout.write(`Bundle size: ${size} bytes (budget: ${budget} bytes).\n`);
