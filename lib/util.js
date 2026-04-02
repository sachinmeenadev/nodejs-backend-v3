const { Config } = require('../config/config');
const crypto = require('crypto');
const bcrypt = require("bcryptjs");
const moment = require('moment');
const JWT = require('../app/middleware/jwt.middleware');

exports.encryptPassword = (paramPassword) => {
    /** password encryption */
    const password = Config.encrypt.salt + paramPassword;
    /** Generate password hash */
    const hash = crypto.createHash(Config.encrypt.algorithm);
    /** Hashing algorithm sha1 */
    hash.update(password);
    return hash.digest(Config.encrypt.digest);
};

exports.compareHashPassword = (password, hashPassword) => {
    return bcrypt.compareSync(password, hashPassword);
};

exports.generateRandomString = (length) => {
    let result = '';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    let counter = 0;
    while (counter < length) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
        counter += 1;
    }
    return result;
}

exports.generateRndInteger = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

exports.generateReferralCode = (string) => {
    let currentDate = new Date();
    return (`${string.toString().substring(1, 4)}FX${currentDate.getYear()}`).toUpperCase()
}

exports.getUserIDByToken = (token) => {
    const tokenData = (token && token !== "") ? token : undefined;
    if (tokenData) {
        const payload = JWT.verifyToken(token.split(" ")[1]);
        return payload.name == "JsonWebTokenError" ? null : payload.userID;
    } else {
        return null
    }
}

exports.getPagingData = (data, pagination, page, limit) => {

    limit = parseInt(limit);
    page = parseInt(page);
    let totalItems = (pagination != null && pagination.length > 0) ? pagination[0]['COUNT(*)'] : 0;
    let totalPages = Math.ceil(totalItems / limit);

    let hasNextPage = false;
    if (totalItems < limit) { hasNextPage = false; } else if (totalPages <= page) { hasNextPage = false; } else { hasNextPage = true; }
    let hasPrevPage = false;
    if (totalItems < limit) { hasPrevPage = false; } else if (page == 1) { hasPrevPage = false; } else { hasPrevPage = true; }

    let paginator = {
        totalItems: totalItems,
        perPageItem: limit,
        currentPage: page,
        nextPage: hasNextPage ? (page + 1) : null,
        prevPage: hasPrevPage ? (page - 1) : null,
        hasNextPage: hasNextPage,
        hasPrevPage: hasPrevPage,
        totalPages: totalPages,
    };

    return {
        items: data,
        paginator: paginator
    }
};

exports.mysqlRealEscapeString = (str) => {
    return str.replace(/[\0\x08\x09\x1a\n\r"'\\\%]/g, function (char) {
        switch (char) {
            case "\0":
                return "\\0";
            case "\x08":
                return "\\b";
            case "\x09":
                return "\\t";
            case "\x1a":
                return "\\z";
            case "\n":
                return "\\n";
            case "\r":
                return "\\r";
            case "\"":
            case "'":
            case "\\":
            case "%":
                return "\\" + char; // prepends a backslash to backslash, percent,
            // and double/single quotes
        }
    });
}

exports.stripSlashes = (str) => {
    return (str + '').replace(/\\(.?)/g, function (s, n1) {
        switch (n1) {
            case '\\':
                return '\\';
            case '0':
                return '\u0000';
            case '':
                return '';
            default:
                return n1;
        }
    });
}

exports.parseJwt = (token) => {
    if (!token) { return; }
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace('-', '+').replace('_', '/');
    return JSON.parse(atob(base64));
}

exports.convertToSlug = (Text) => {
    return Text.toLowerCase()
        .replace(/ /g, '-')
        .replace(/-+/g, '-')
        .replace(/[^\w-]+/g, '');
}

exports.generateUniqueID = (string) => {

    const moment = require('moment');
    // Remove special characters and spaces from the string
    let cleanString = string.toString().replace(/[^a-zA-Z0-9]/g, "");

    // Format current timestamp
    let currentDate = moment().format('X');

    // Extract parts for uniqueness
    let stringStart = cleanString.substring(0, 10);
    let stringMid = currentDate.substring(1, 4);
    let stringEnd = currentDate.slice(-3);

    // Construct unique ID
    return (`${stringStart}${stringMid}${stringEnd}`).toUpperCase();
}

exports.escapeForMySQLRegex = (str) => {
    if (typeof str !== 'string') {
        throw new Error('Input must be a string');
    }

    // List of MySQL REGEXP special characters
    const specialChars = ['\\', '.', '+', '*', '?', '^', '$', '(', ')', '[', ']', '{', '}', '|'];

    // Escape each special character
    specialChars.forEach(char => {
        const escapedChar = '\\\\' + char; // Double backslash for MySQL
        str = str.replace(new RegExp(`\\${char}`, 'g'), escapedChar);
    });

    return str;
}