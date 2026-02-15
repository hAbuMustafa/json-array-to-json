import fs from 'node:fs';

const args = process.argv.slice(2);

const HINT_EXAMPLE = 'ℹ️ Example: node index.js source=source.json id=code';

if (args.length !== 2) {
  console.error(
    "⛔ Didn't supply correct number of arguments (source JSON file path or object key identifier)."
  );
  console.log(HINT_EXAMPLE);

  process.exit(1);
}

args.forEach((arg) => {
  if (!arg.includes('=')) {
    console.error(`⛔ Malformed argument "${arg}"`);
    console.log(HINT_EXAMPLE);

    process.exit(1);
  }
});

const [_, filePath] = args[0].split('=');
const [$, identifier] = args[1].split('=');

let fileContent;

try {
  fileContent = fs.readFileSync(filePath, 'utf8');
} catch (err) {
  console.error('⛔ Error reading file:', filePath);
  process.exit(1);
}

let source;

try {
  source = JSON.parse(fileContent);
} catch (err) {
  console.error('⛔ Error parsing JSON from:', filePath);
  process.exit(1);
}

const mappedArr = source.reduce((acc, curr) => {
  acc[curr[identifier]] = curr;

  return acc;
}, {});

fs.writeFile('output.json', JSON.stringify(mappedArr, null, 4), 'utf-8', (err) => {
  if (err) {
    console.error('⛔ Error:\n', err);
    return;
  }
  console.log('✅ Data Written Successfully');
});
