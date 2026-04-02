const fs = require("fs");
const path = require("path");

const logFolderPath = path.resolve(__dirname, `..${path.sep}`, "logs");
// console.log("Logs Path:", logFolderPath);

if (!fs.existsSync(logFolderPath)) {
    fs.mkdirSync(logFolderPath, { recursive: true });
}

var logWriteStream = fs.createWriteStream(`${logFolderPath}${path.sep}log.txt`);
var infoWriteStream = fs.createWriteStream(`${logFolderPath}${path.sep}info.txt`);
var errorWriteStream = fs.createWriteStream(`${logFolderPath}${path.sep}error.txt`);
var debugWriteStream = fs.createWriteStream(`${logFolderPath}${path.sep}debug.txt`);

exports.info = (moduleName, functionName, msg) => {
    const message = `${new Date().toISOString()} : ${moduleName} : ${functionName} : ${JSON.stringify(msg)} \n`;
    infoWriteStream.write(message);
}

exports.log = (moduleName, functionName, msg) => {
    const message = `${new Date().toISOString()} : ${moduleName} : ${functionName} : ${JSON.stringify(msg)} \n`;
    logWriteStream.write(message);
}

exports.error = (moduleName, functionName, msg) => {
    let message = "";

    try {
        message = `${new Date().toISOString()} : ${moduleName} : ${functionName} : ${JSON.stringify(msg)} \n`;
    } catch (err) {
        message = `${new Date().toISOString()} : ${moduleName} : ${functionName} : ${msg.toString()} \n`;
    }

    errorWriteStream.write(message);
}

exports.debug = (moduleName, functionName, msg) => {
    const message = `${new Date().toISOString()} : ${moduleName} : ${functionName} : ${JSON.stringify(msg)} \n`;
    debugWriteStream.write(message);
}

