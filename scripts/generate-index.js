import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get current file directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get the apis directory
const apisDir = path.resolve(__dirname, '../apis');

// Read all files in the apis directory
const files = fs.readdirSync(apisDir);

// Create the content for index.ts
let indexContent = `/* eslint-disable */
// @ts-ignore
`;

// 要排除的文件列表
const excludeFiles = ['index.ts', 'http-client.ts'];

// Add exports for all .ts files (excluding index.ts and http-client.ts)
files.forEach(file => {
  if (file.endsWith('.ts') && !excludeFiles.includes(file)) {
    // Get the file name without .ts extension
    const moduleName = file.replace('.ts', '');
    
    // Add export statement
    indexContent += `export * from './${moduleName}';\n`;
  }
});

// Write the index.ts file
fs.writeFileSync(path.join(apisDir, 'index.ts'), indexContent);

console.log('✅ Generated index.ts file in the apis directory (without http-client)'); 