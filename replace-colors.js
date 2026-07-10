import fs from 'fs';
import path from 'path';

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace string 'white' (with boundaries to avoid white-space)
  // Replace #fff, #ffffff
  let newContent = content
    .replace(/(?<!-)\bwhite\b(?!-space)/g, '#000000')
    .replace(/#fff\b/gi, '#000000')
    .replace(/#ffffff\b/gi, '#000000');
    
  if (content !== newContent) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log('Updated ' + filePath);
  }
}

function walkDir(dir) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      walkDir(dirPath);
    } else {
      if (dirPath.endsWith('.astro') || dirPath.endsWith('.css') || dirPath.endsWith('.ts')) {
        replaceInFile(dirPath);
      }
    }
  });
}

walkDir('./src');
