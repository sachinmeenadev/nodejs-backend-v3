In frontend portals add the below functionality to pass custom header in the APIs


import CryptoJS from 'crypto-js';

const encryptSecret = (secret) => {
    const salt = SALT
    const timestamp = Math.floor(Date.now() / 1000);
    const payload = `${secret}:${timestamp}`;
    const encrypted = CryptoJS.AES.encrypt(payload, salt).toString();
    return encrypted;
}

headers["x-fbsc-checksum"] = encryptSecret(SECRET_KEY);