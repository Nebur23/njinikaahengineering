import sharp from 'sharp';
import { existsSync } from 'fs';
import { join } from 'path';

// Base filenames (without extension)
const files = [
    'products/pelleting-machine', 
    'products/sheller-grinder', 
    'products/hose-barb-fitting', 
    'process/fabrication-pump', 
    'process/sheller-in-use', 
    'hero/hero-render'
];

// Extensions to check
const extensions = ['.jpg', '.jpeg', '.png'];

(async () => {
    console.log('Starting image optimization...\n');
    
    for (const f of files) {
        let srcPath = null;
        
        // Find the first matching extension in the folder
        for (const ext of extensions) {
            const fullPath = join('src/assets', `${f}${ext}`);
            if (existsSync(fullPath)) {
                srcPath = fullPath;
                break;
            }
        }

        // Skip if no source file is found
        if (!srcPath) {
            console.warn(`[SKIP] No source file found for "${f}" (checked .jpg, .jpeg, .png)`);
            continue;
        }

        console.log(`[PROCESSING] ${srcPath}...`);
        
        // Process: trim whitespace/black bars -> resize -> convert to webp
        await sharp(srcPath)
            .trim()
            .resize({ width: 1200, withoutEnlargement: true })
            .webp({ quality: 72 })
            .toFile(join('src/assets', `${f}.webp`));
            
        console.log(`[OK] Created src/assets/${f}.webp\n`);
    }
    
    console.log('Optimization complete!');
})();