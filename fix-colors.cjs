const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir('./src', function(filePath) {
  if (filePath.endsWith('.astro') || filePath.endsWith('.css') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let originalContent = content;

    // Fix the accidental white-collar translation issue
    content = content.replace(/#000000-collar/g, 'white-collar');
    
    // Replace text color declarations
    content = content.replace(/color:\s*#000000/g, 'color: #F9FAFB');
    
    // Replace stroke colors
    content = content.replace(/stroke:\s*#000000/g, 'stroke: #F9FAFB');
    content = content.replace(/stroke="#000000"/g, 'stroke="#F9FAFB"');
    
    // Replace button variant bugs
    content = content.replace(/variant="#000000"/g, 'variant="primary"');

    // ONLY replace fill="#000000" inside the footer or header (for social icons/mobile menu)
    if (filePath.includes('Footer.astro') || filePath.includes('Header.astro')) {
      content = content.replace(/fill="#000000"/g, 'fill="#F9FAFB"');
    }

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log('Fixed:', filePath);
    }
  }
});
