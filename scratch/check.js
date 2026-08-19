const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'public', 'cyberpunk-tumbler-commerce2.html');
console.log('Reading file:', filePath);

const content = fs.readFileSync(filePath, 'utf8');

// Find the line where base64Video is defined
const lines = content.split('\n');
let base64Line = '';
for (let line of lines) {
  if (line.trim().startsWith('const base64Video = "data:video')) {
    base64Line = line.trim();
    break;
  }
}

if (!base64Line) {
  console.error('FAIL: Could not locate the base64Video variable assignment.');
  process.exit(1);
}

console.log('Found variable declaration line of length:', base64Line.length);

const startIdx = base64Line.indexOf('"') + 1;
const endIdx = base64Line.lastIndexOf('"');
const base64Val = base64Line.substring(startIdx, endIdx);

console.log('Extracted value of length:', base64Val.length);

const parts = base64Val.split(',');
console.log('Header part:', parts[0]);

if (!parts[1]) {
  console.error('FAIL: Base64 data payload is missing or empty.');
  process.exit(1);
}

try {
  const buf = Buffer.from(parts[1], 'base64');
  console.log('SUCCESS: Decoded successfully to a binary buffer of size:', buf.length, 'bytes');
} catch (err) {
  console.error('FAIL: Decode threw an error:', err);
  process.exit(1);
}
