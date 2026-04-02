const { sendErrorResponse, sendResponse, generateResponseBody, sendAndWriteErrorResponse } = require('../../../../lib/serverResponse');
const Validation = require('../../../../lib/validation');
const { Message } = require('../../../../config/message');
const LocationService = require('../../../services/v1/master/location.service');

// get the location address from the lat & long
exports.getReverseGeoLocation = (req, reply) => {

    const { lat, long } = req.query;
    let latValidation = Validation.validateField(lat, { emptyField: "Please enter the latitude value" });
    let longValidation = Validation.validateField(lat, { emptyField: "Please enter the longitude value" });
    if (latValidation['error']) {
        sendErrorResponse({ statusCode: latValidation['statusCode'], message: latValidation['message'], reply: reply });
        return;
    } if (longValidation['error']) {
        sendErrorResponse({ statusCode: longValidation['statusCode'], message: longValidation['message'], reply: reply });
        return;
    }
    LocationService.getReverseGeoLocation({ lat, long }).then(async response => {
        sendResponse({
            statusCode: Message.location.success.statusCode,
            message: Message.location.success.message.locationAddress,
            data: generateResponseBody(response),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

// get the geo locations (lat, long) from the address
exports.getGeoLocation = (req, reply) => {

    const { address } = req.query;
    let addressValidation = Validation.validateField(address, { emptyField: "Please enter the address" });
    if (addressValidation['error']) {
        sendErrorResponse({ statusCode: addressValidation['statusCode'], message: addressValidation['message'], reply: reply });
        return;
    }
    LocationService.getGeoLocation({ address }).then(async response => {
        sendResponse({
            statusCode: Message.location.success.statusCode,
            message: Message.location.success.message.locationAddress,
            data: generateResponseBody(response),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};