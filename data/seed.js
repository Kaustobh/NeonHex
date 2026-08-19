const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Paths configuration
const SOURCE_DIR = 'C:\\Users\\Kaust\\Downloads\\ui ux\\Art Gallery';
const TARGET_DIR = path.join(__dirname, '..', 'public', 'uploads');
const DB_JSON_PATH = path.join(__dirname, 'db.json');

// Mappings of target relics to source picture files
const relicsMapping = [
  { id: 'relic-1', src: 'Picture1.jpg', dest: 'relic_1.webp' },
  { id: 'relic-2', src: 'Picture3.jpg', dest: 'relic_2.webp' }, // Medusa snakes is Picture3
  { id: 'relic-3', src: 'Picture2.jpg', dest: 'relic_3.webp' }, // Nun is Picture2
  { id: 'relic-4', src: 'Picture4.jpg', dest: 'relic_4.webp' }, // Oni mask is Picture4
  { id: 'relic-5', src: 'Picture5.jpg', dest: 'relic_5.webp' }, // Angels is Picture5
  { id: 'relic-6', src: 'Picture6.jpg', dest: 'relic_6.webp' }, // Statue is Picture6
  { id: 'relic-7', src: 'Picture7.png', dest: 'relic_7.webp' }  // Entity is Picture7
];

async function runSeed() {
  console.log('--- Elysium Vault Database and Asset Seeding Started ---');

  // 1. Ensure target public directory exists
  if (!fs.existsSync(TARGET_DIR)) {
    fs.mkdirSync(TARGET_DIR, { recursive: true });
    console.log('Created uploads directory:', TARGET_DIR);
  }

  // 2. Copy and optimize local images
  console.log('Checking local downloads directory for high-res art assets...');
  for (const item of relicsMapping) {
    const sourceFilePath = path.join(SOURCE_DIR, item.src);
    const targetFilePath = path.join(TARGET_DIR, item.dest);

    if (fs.existsSync(sourceFilePath)) {
      try {
        console.log(`Processing and compressing source asset: ${item.src} -> ${item.dest}...`);
        await sharp(sourceFilePath)
          .webp({ quality: 80 }) // Optimize and convert to WebP at 80% quality
          .toFile(targetFilePath);
        console.log(`Successfully optimized and saved: ${item.dest}`);
      } catch (err) {
        console.error(`Error compressing ${item.src} using sharp:`, err.message);
        // Fallback: simple copy if compression fails
        try {
          console.log(`Attempting fallback copy for ${item.src}...`);
          fs.copyFileSync(sourceFilePath, targetFilePath.replace('.webp', path.extname(item.src)));
          console.log('Fallback copy succeeded.');
        } catch (copyErr) {
          console.error(`Fallback copy also failed for ${item.src}:`, copyErr.message);
        }
      }
    } else {
      console.warn(`Source asset NOT found at: ${sourceFilePath}. Checking backup files...`);
      // See if we can find ideas_14.jpg etc.
      let alternativeSrc = '';
      if (item.id === 'relic-1') alternativeSrc = 'ideas_14.jpg';
      if (item.id === 'relic-3') alternativeSrc = 'ideas_16.jpg';
      if (item.id === 'relic-5') alternativeSrc = 'ideas_18.jpg';

      if (alternativeSrc) {
        const altPath = path.join(SOURCE_DIR, alternativeSrc);
        if (fs.existsSync(altPath)) {
          try {
            console.log(`Found alternative asset ${alternativeSrc}, compressing...`);
            await sharp(altPath)
              .webp({ quality: 80 })
              .toFile(targetFilePath);
            console.log(`Successfully optimized alternative and saved: ${item.dest}`);
            continue;
          } catch (altErr) {
            console.error(`Error processing alternative ${alternativeSrc}:`, altErr.message);
          }
        }
      }

      // If no local file is found, we will create a high-quality solid gradient placeholder image using sharp!
      try {
        console.log(`Creating high-quality synthetic cyberpunk placeholder for ${item.dest}...`);
        const width = 600;
        const height = 800;
        // Let's create an SVG buffer with a cyberpunk theme
        const colors = [
          '#1a1a1a', // Dark BG
          item.id === 'relic-1' ? '#8084ee' : '#c7a86a', // Accent or Gold
        ];
        const svg = `
          <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="grad-${item.id}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#1a1a1a;stop-opacity:1" />
                <stop offset="100%" style="stop-color:${colors[1]};stop-opacity:0.3" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#grad-${item.id})" />
            <rect x="20" y="20" width="${width - 40}" height="${height - 40}" fill="none" stroke="${colors[1]}" stroke-width="2" opacity="0.3" />
            <circle cx="${width/2}" cy="${height/2}" r="120" fill="none" stroke="${colors[1]}" stroke-width="4" opacity="0.5" />
            <path d="M ${width/2 - 80} ${height/2} L ${width/2 + 80} ${height/2} M ${width/2} ${height/2 - 80} L ${width/2} ${height/2 + 80}" stroke="${colors[1]}" stroke-width="2" opacity="0.4" />
            <text x="50%" y="85%" dominant-baseline="middle" text-anchor="middle" font-family="'Orbitron', sans-serif" font-size="24" fill="${colors[1]}" letter-spacing="4">${item.id.toUpperCase()}</text>
          </svg>
        `;
        await sharp(Buffer.from(svg))
          .webp()
          .toFile(targetFilePath);
        console.log(`Created synth placeholder for missing asset: ${item.dest}`);
      } catch (synthErr) {
        console.error(`Failed to generate synth placeholder for ${item.dest}:`, synthErr.message);
      }
    }
  }

  // 3. Populate database if MongoDB is connected, or ensure db.json is synced
  console.log('Seeding the local JSON database file...');
  try {
    // Read the db.json file
    if (fs.existsSync(DB_JSON_PATH)) {
      const db = JSON.parse(fs.readFileSync(DB_JSON_PATH, 'utf-8'));
      // Sync it
      db.artist = {
        name: "Kaustobh Bhattacharya",
        email: "kaustobh1920@gmail.com",
        linkedin: "https://www.linkedin.com/in/kaustobh-bhattacharya-tech",
        bio: "Visionary fusing ancient relics with techno dystopia."
      };
      
      // Update image paths to point to optimized .webp images
      db.relics = db.relics.map((relic, index) => {
        const mapping = relicsMapping[index];
        return {
          ...relic,
          imageSecureUrl: `/uploads/${mapping.dest}`
        };
      });

      fs.writeFileSync(DB_JSON_PATH, JSON.stringify(db, null, 2), 'utf-8');
      console.log('Successfully synced local JSON database data!');
    }
  } catch (err) {
    console.error('Error syncing local JSON database data:', err.message);
  }

  console.log('--- Seeding Process Completed Successfully! ---');
}

runSeed();
