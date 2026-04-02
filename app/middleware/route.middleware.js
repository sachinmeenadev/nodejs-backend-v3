const AuthMiddleware = require("./auth.middleware");
const { Config } = require("../../config/config");
const CryptoJS = require('crypto-js');
const { Message } = require("../../config/message");
const { sendErrorResponse } = require("../../lib/serverResponse");

function decryptSecret(encryptedString) {
    const ALLOWED_DRIFT = 60;
    try {
        const bytes = CryptoJS.AES.decrypt(encryptedString, Config.server.salt);
        const decrypted = bytes.toString(CryptoJS.enc.Utf8);

        const [secret, ts] = decrypted.split(':');
        const timestamp = parseInt(ts, 10);
        const now = Math.floor(Date.now() / 1000);

        if (!secret || !timestamp) {
            return { valid: false, reason: 'Malformed decrypted string' };
        }

        if (secret !== Config.server.secretKey) {
            return { valid: false, reason: 'Secret mismatch' };
        }

        if (Math.abs(now - timestamp) > ALLOWED_DRIFT) {
            return { valid: false, reason: 'Timestamp expired' };
        }

        return { valid: true };
    } catch (err) {
        return { valid: false, reason: 'Decryption failed' };
    }
}

module.exports = async function (req, res) {
    const secretKey = req.headers['x-fbsc-checksum'];
    if (Config.server.mode == 'development') {
        if (req.routeOptions.config.bypassJWT) {
            console.log("NON_AUTHENTICATED_URL", req.url)
            return;
        }
        await AuthMiddleware(req, res);
    } else {
        if (!secretKey) {
            return sendErrorResponse({
                message: Message.unAuthorize.message.invalidAccess,
                statusCode: Message.unAuthorize.statusCode,
                reply: res,
            });
        } else {
            const decryptedSecretKey = decryptSecret(secretKey);

            console.log("DECRYPTED_SECRET_KEY", decryptedSecretKey);

            if (!decryptedSecretKey.valid) {
                return sendErrorResponse({
                    message: Message.unAuthorize.message.invalidAccess,
                    statusCode: Message.unAuthorize.statusCode,
                    reply: res,
                });
            } else {
                if (req.routeOptions.config.bypassJWT) {
                    console.log("NON_AUTHENTICATED_URL", req.url)
                    return;
                }
                await AuthMiddleware(req, res);
            }
        }
    }
};
