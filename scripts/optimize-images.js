const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const TARGET_DIRS = [
  path.join(__dirname, "../public/images"),
  path.join(__dirname, "../public/craftsmanship"),
  path.join(__dirname, "../public/backgrounds"),
];

function getFiles(dir, files_ = []) {
  if (!fs.existsSync(dir)) return files_;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getFiles(filePath, files_);
    } else {
      files_.push(filePath);
    }
  }
  return files_;
}

async function optimizeImages() {
  console.log("=== Starting High-Performance Image Optimization ===");

  let totalOldSize = 0;
  let totalNewSize = 0;
  let optimizedCount = 0;

  for (const dir of TARGET_DIRS) {
    const allFiles = getFiles(dir);

    for (const file of allFiles) {
      // Remove temporary .part sync files
      if (file.endsWith(".part")) {
        try {
          fs.unlinkSync(file);
          console.log(`[CLEANUP] Removed temporary part file: ${path.basename(file)}`);
        } catch (e) {}
        continue;
      }

      const ext = path.extname(file).toLowerCase();
      if (![".jpg", ".jpeg", ".png"].includes(ext)) continue;

      const stat = fs.statSync(file);
      const sizeKB = stat.size / 1024;
      totalOldSize += stat.size;

      // Only optimize if image is larger than 350KB
      if (sizeKB < 350) {
        totalNewSize += stat.size;
        continue;
      }

      try {
        const inputBuffer = fs.readFileSync(file);
        let sharpInstance = sharp(inputBuffer);
        const metadata = await sharpInstance.metadata();

        // Target: max dimension 2000px, progressive JPEG quality 82 (visually lossless)
        let pipeline = sharpInstance.rotate(); // auto-orient from EXIF

        if (metadata.width > 2048 || metadata.height > 2048) {
          pipeline = pipeline.resize({
            width: 2048,
            height: 2048,
            fit: "inside",
            withoutEnlargement: true,
          });
        }

        let outputBuffer;
        if (ext === ".png") {
          outputBuffer = await pipeline
            .png({ quality: 84, compressionLevel: 8 })
            .toBuffer();
        } else {
          outputBuffer = await pipeline
            .jpeg({ quality: 82, progressive: true, mozjpeg: true })
            .toBuffer();
        }

        // Only overwrite if output is actually smaller
        if (outputBuffer.length < stat.size) {
          fs.writeFileSync(file, outputBuffer);
          const newSizeKB = outputBuffer.length / 1024;
          const reduction = (((stat.size - outputBuffer.length) / stat.size) * 100).toFixed(1);
          console.log(
            `[OPTIMIZED] ${path.basename(file)}: ${(sizeKB / 1024).toFixed(1)}MB -> ${(newSizeKB / 1024).toFixed(2)}MB (-${reduction}%)`
          );
          totalNewSize += outputBuffer.length;
          optimizedCount++;
        } else {
          totalNewSize += stat.size;
        }
      } catch (err) {
        console.error(`[ERROR] Failed to optimize ${path.basename(file)}:`, err.message);
        totalNewSize += stat.size;
      }
    }
  }

  console.log("====================================================");
  console.log(`Optimized ${optimizedCount} images.`);
  console.log(`Total Initial Size: ${(totalOldSize / (1024 * 1024)).toFixed(1)} MB`);
  console.log(`Total Optimized Size: ${(totalNewSize / (1024 * 1024)).toFixed(1)} MB`);
  const totalSaved = totalOldSize - totalNewSize;
  console.log(
    `Bandwidth Saved: ${(totalSaved / (1024 * 1024)).toFixed(1)} MB (-${(
      (totalSaved / totalOldSize) *
      100
    ).toFixed(1)}%)`
  );
  console.log("====================================================");
}

optimizeImages();
