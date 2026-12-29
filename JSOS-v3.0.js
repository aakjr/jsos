const fsm = require('fs');
const path = require('path');
const dirname = process.cwd();


global.release = '1.0';
let name = `JFS-r${global.release}.json`;
let fsFilePath = `${dirname}/${name}`;

fsm.access(fsFilePath, e => {
    if (e) throw e;
    fsm.readFile(fsFilePath, async (err, res) => {
        if (err) throw err;
        global.fs = JSON.parse(res.toString());
        let init_file = fs.contents.find(file => file.name === 'init' && file.type === 'file');
        if (!init_file) throw new Error('No init file found in FS');
        await eval(init_file.contents);
        if (typeof kernel_init === 'function') kernel_init();
    });
});
