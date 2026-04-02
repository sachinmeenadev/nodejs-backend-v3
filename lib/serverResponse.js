const logger = require("../helpers/logger");

let moduleName = "Server Response";

exports.generateResponseBody = (data, pagination) => {
    if (typeof (data) == "object") {
        return data;
    } else {
        const response = {
            recordCount: (typeof (data) == "object" ? 1 : data.length),
            item: data,
            pagination: pagination
        }
        return response;
    }
};

//send response with custom message and status code
exports.sendResponse = ({ statusCode, message, data, reply }) => {
    const response = {
        "success": true,
        "statusCode": statusCode,
        "message": message,
        "data": data,
    };
    reply.send(response)
};

//send response with static message and status code 
exports.sendSuccessResponse = ({ statusCode, message, data, reply }) => {
    const response = {
        "success": true,
        "statusCode": statusCode,
        "message": message,
        "data": data,
    };
    reply.send(response)
};

exports.sendErrorResponse = ({ module = moduleName, statusCode, message, reply, data = null }) => {
    logger.error(module, "sendAndWriteErrorResponse", message);
    const error = {
        "success": false,
        "statusCode": statusCode,
        "message": message,
        "data": data,
    }
    reply.status(statusCode).send(error);
};

//send error response with message and status code and save to logs
exports.sendAndWriteErrorResponse = ({ module = moduleName, error, reply }) => {
    logger.error(module, "sendAndWriteErrorResponse", error);
    reply.status(error.statusCode || 400).send(error);
};