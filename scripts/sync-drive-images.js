const fs = require('fs');
const path = require('path');
const { google } = require('googleapis');
require('dotenv').config({ path: '.env.local' });

// Configuration
const API_KEY = process.env.GOOGLE_API_KEY;
const FOLDER_ID = process.env.DRIVE_FOLDER_ID;
const OUTPUT_DIR = path.join(__dirname, '../public/images/drive');
const DATA_FILE = path.join(__dirname, '../src/data/driveAssets.json');

async function syncDriveImages() {
  if (!API_KEY || !FOLDER_ID) {
    console.error('❌ Missing GOOGLE_API_KEY or DRIVE_FOLDER_ID in .env.local');
    console.error('Please create a .env.local file with these variables to use this script.');
    process.exit(1);
  }

  console.log('🔄 Initializing Google Drive API...');
  const drive = google.drive({
    version: 'v3',
    auth: API_KEY
  });

  // Ensure output directory exists
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  try {
    console.log(`📂 Fetching files from Drive folder: ${FOLDER_ID}`);
    const response = await drive.files.list({
      q: `'${FOLDER_ID}' in parents and mimeType contains 'image/'`,
      fields: 'files(id, name, mimeType)',
    });

    const files = response.data.files;
    if (!files || files.length === 0) {
      console.log('⚠️ No images found in this folder.');
      fs.writeFileSync(DATA_FILE, JSON.stringify([]));
      return;
    }

    console.log(`🖼️ Found ${files.length} images. Downloading...`);
    const downloadedImages = [];

    for (const file of files) {
      const filePath = path.join(OUTPUT_DIR, file.name);
      const publicPath = `/images/drive/${file.name}`;
      
      console.log(`⬇️ Downloading ${file.name}...`);
      
      const dest = fs.createWriteStream(filePath);
      
      const res = await drive.files.get(
        { fileId: file.id, alt: 'media' },
        { responseType: 'stream' }
      );
      
      await new Promise((resolve, reject) => {
        res.data
          .on('end', () => {
            console.log(`✅ Saved ${file.name}`);
            downloadedImages.push({
              src: publicPath,
              alt: file.name
            });
            resolve();
          })
          .on('error', err => {
            console.error(`❌ Error downloading ${file.name}:`, err);
            reject(err);
          })
          .pipe(dest);
      });
    }

    // Save metadata
    fs.writeFileSync(DATA_FILE, JSON.stringify(downloadedImages, null, 2));
    console.log(`\n🎉 Successfully synced ${downloadedImages.length} images!`);
    console.log(`Data saved to: ${DATA_FILE}`);

  } catch (error) {
    console.error('❌ Error syncing with Google Drive:');
    if (error.message && error.message.includes('keyInvalid')) {
      console.error('The GOOGLE_API_KEY provided is invalid.');
    } else {
      console.error(error.message);
    }
  }
}

syncDriveImages();
