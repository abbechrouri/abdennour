const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Configuration for different logo versions
const conversions = [
  // Main vertical logo
  { input: 'logo.svg', output: 'logo-512.png', width: 512 },
  { input: 'logo.svg', output: 'logo-1024.png', width: 1024 },
  { input: 'logo.svg', output: 'logo-2048.png', width: 2048 },

  // Icon version
  { input: 'logo-icon.svg', output: 'logo-icon-256.png', width: 256 },
  { input: 'logo-icon.svg', output: 'logo-icon-512.png', width: 512 },

  // Horizontal version
  { input: 'logo-horizontal.svg', output: 'logo-horizontal-512.png', width: 512 },
  { input: 'logo-horizontal.svg', output: 'logo-horizontal-1024.png', width: 1024 }
];

async function convertSvgToPng() {
  console.log('🎨 Starting SVG to PNG conversion...\n');

  for (const config of conversions) {
    try {
      const inputPath = path.join(__dirname, config.input);
      const outputPath = path.join(__dirname, config.output);

      // Check if input file exists
      if (!fs.existsSync(inputPath)) {
        console.log(`⚠️  Skipping ${config.input} (file not found)`);
        continue;
      }

      await sharp(inputPath)
        .resize(config.width)
        .png()
        .toFile(outputPath);

      const stats = fs.statSync(outputPath);
      console.log(`✅ Created ${config.output} (${Math.round(stats.size / 1024)}KB)`);
    } catch (error) {
      console.error(`❌ Error converting ${config.input}: ${error.message}`);
    }
  }

  console.log('\n🎉 Conversion complete!');
}

convertSvgToPng().catch(console.error);
