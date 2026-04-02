const JWT = require("./jwt.middleware");
const { Message } = require("../../config/message");
const { sendErrorResponse } = require("../../lib/serverResponse");

module.exports = async (req, res) => {
    // check token if available
    const token = req.headers.authorization && req.headers.authorization !== "";

    if (!token) {
        return sendErrorResponse({
            message: Message.unAuthorize.message.tokenNotPresent,
            statusCode: Message.unAuthorize.statusCode,
            reply: res,
        });
    }

    // check payload
    try {
        const payload = JWT.verifyToken(req.headers.authorization.split(" ")[1]);
        if (!req.routeOptions.config.checkRole.includes(payload.adminRole)) {
            return sendErrorResponse({
                message: Message.unAuthorize.message.invalidRole,
                statusCode: Message.unAuthorize.statusCode,
                reply: res,
            });
        }

        if (payload['name'] == 'JsonWebTokenError') {
            return sendErrorResponse({
                message: Message.unAuthorize.message.invalid,
                statusCode: Message.unAuthorize.statusCode,
                reply: res,
            });
        }

        if (payload['name'] == 'TokenExpiredError') {
            return sendErrorResponse({
                message: Message.unAuthorize.message.tokenExpired,
                statusCode: Message.unAuthorize.statusCode,
                reply: res,
            });
        }

        return;
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return sendErrorResponse({
                message: Message.unAuthorize.message.tokenExpired,
                statusCode: Message.unAuthorize.statusCode,
                reply: res,
            });
        }

        return sendErrorResponse({
            message: Message.unAuthorize.message.invalid,
            statusCode: Message.unAuthorize.statusCode,
            reply: res,
        });
    }
};
