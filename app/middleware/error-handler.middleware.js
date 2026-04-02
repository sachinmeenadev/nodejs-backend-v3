
const logger = require("../../helpers/logger");
const mongoose = require("mongoose");
const { sendErrorResponse } = require("../../lib/serverResponse");


class CustomError extends Error {
    constructor({ name = "", status = false, msg = "", error, code = 500 }) {
        super(msg);
        this.status = status;
        this.msg = msg;
        this.name = name;
        this.error = error;
        this.code = code;

        Error.captureStackTrace(this);
    }
}

function errorHandler(error, _req, res) {
    if (error instanceof CustomError) {
        return sendErrorResponse({
            statusCode: error.code || 400,
            message: error.msg,
            reply: res
        });
    }

    if (error instanceof mongoose.Error.CastError || error instanceof mongoose.Error.ValidationError) {
        logger.error("errorHandler", "errorHandler", error.msg);
        return sendErrorResponse({
            statusCode: error.code || 400,
            message: error.toString(),
            reply: res
        });
    }

    logger.error("errorHandler", "errorHandler", error.msg);

    if (error.statusCode === 429) {
        return sendErrorResponse({
            statusCode: error.statusCode || 400,
            message: 'You hit the rate limit! Slow down please!',
            reply: res
        });
    } else {
        return sendErrorResponse({
            statusCode: error.code || 400,
            message: error.toString(),
            reply: res
        });
    }
}

module.exports = { errorHandler, CustomError };