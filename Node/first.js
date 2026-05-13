console.log('First Node Program.');

const fs = require('fs');
fs.writeFile('output.txt', 'Hello Node JS', (err) => {
    if (err) console.log("Error while writing to file");
    else console.log('Successfully written to file');
})