const fs = require('fs');
const path = require('path');
const svgstore = require('svgstore');

const iconsDir = path.join(__dirname, '..', 'public', 'icons');
const outputFile = path.join(iconsDir, 'sprite.svg');

const sprites = svgstore();

fs.readdirSync(iconsDir)
  .filter(file => file.endsWith('.svg') && file !== 'sprite.svg')
  .forEach(file => {
    const iconName = path.basename(file, '.svg');
    const iconPath = path.join(iconsDir, file);
    const svgContent = fs.readFileSync(iconPath, 'utf8');
    sprites.add(iconName, svgContent);
  });

fs.writeFileSync(outputFile, sprites.toString());
console.log('SVG sprite generated at', outputFile);