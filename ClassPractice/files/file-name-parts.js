const path = require('path');

function describeFileName(fileName) {
    const parsed = path.parse(fileName);

    return {
        directory: parsed.dir || '.',
        baseName: parsed.name,
        extension: parsed.ext
    };
}

console.log(describeFileName('pages/contact.html'));
