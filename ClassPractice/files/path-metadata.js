const fs = require('fs');
const path = require('path');

async function showFileMetadata(filePath = __filename) {
    const absolutePath = path.resolve(filePath);
    const stats = await fs.promises.stat(absolutePath);

    console.log({
        name: path.basename(absolutePath),
        extension: path.extname(absolutePath),
        sizeInBytes: stats.size,
        isFile: stats.isFile()
    });
}

showFileMetadata().catch((error) => {
    console.error('Unable to read file metadata:', error.message);
    process.exitCode = 1;
});
