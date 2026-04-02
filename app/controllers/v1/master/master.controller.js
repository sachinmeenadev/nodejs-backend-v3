const JWT = require('../../../middleware/jwt.middleware');
const { sendErrorResponse, sendResponse, generateResponseBody, sendAndWriteErrorResponse } = require('../../../../lib/serverResponse');
const Validation = require('../../../../lib/validation');
const { Message } = require('../../../../config/message');
const MasterService = require('../../../services/v1/master/master.service');

// get country list
exports.countryList = (req, reply) => {

    MasterService.countryList().then(async response => {
        sendResponse({
            statusCode: Message.country.success.statusCode,
            message: Message.country.success.message.countryList,
            data: generateResponseBody(response),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

// get the list of the states
exports.stateList = (req, reply) => {

    const { countryID } = req.query;
    let countryIDValidation = Validation.validateNumericField(countryID, { emptyField: "Please select country first", validField: "Please enter valid country ID" });
    if (countryIDValidation['error'] || countryID == 0) {
        sendErrorResponse({ statusCode: countryIDValidation['statusCode'], message: countryIDValidation['message'] || Message.country.error.message.countryIDReq, reply: reply });
        return;
    }
    MasterService.stateList({ countryID }).then(async response => {
        sendResponse({
            statusCode: Message.country.success.statusCode,
            message: Message.country.success.message.stateList,
            data: generateResponseBody(response),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

// get the list of the cities
exports.cityList = (req, reply) => {

    const { countryID, stateID } = req.query;
    let stateIDValidation = Validation.validateNumericField(stateID, { emptyField: "Please select the state first", validField: "Please enter valid state ID" });
    let countryIDValidation = Validation.validateNumericField(countryID, { emptyField: "Please select country first", validField: "Please enter valid country ID" });
    if (stateIDValidation['error'] || stateID == 0) {
        sendErrorResponse({ statusCode: stateIDValidation['statusCode'], message: stateIDValidation['message'] || Message.country.error.message.stateIDReq, reply: reply });
        return;
    } if (countryIDValidation['error'] || countryID == 0) {
        sendErrorResponse({ statusCode: countryIDValidation['statusCode'], message: countryIDValidation['message'] || Message.country.error.message.countryIDReq, reply: reply });
        return;
    }
    MasterService.cityList({ countryID, stateID }).then(async response => {
        sendResponse({
            statusCode: Message.country.success.statusCode,
            message: Message.country.success.message.cityList,
            data: generateResponseBody(response),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

// get the list of the widgets - with pagination
exports.widgetsList = (req, reply) => {

    const { searchFilter, statusFilter, page, limit } = req.query;
    // statusFilter - active/deleted
    MasterService.widgetsList({ searchFilter, statusFilter, page, limit }).then(async response => {
        sendResponse({
            statusCode: Message.widget.success.statusCode,
            message: Message.widget.success.message.widgetsList,
            data: generateResponseBody(response),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

// Update the widgets status
exports.updateWidgetStatus = (req, reply) => {

    const { adminID } = JWT.verifyToken(req.headers.authorization.split(" ")[1]);
    const { widgetID, status } = req.body;
    const widgetStatus = ['active', 'deleted'];

    let adminIDValidation = Validation.validateNumericField(adminID, { emptyField: "Please enter a admin id", validField: "Please enter a valid admin id" });
    let widgetStatusValidation = Validation.validateField(status, { emptyField: "Please select the widget status" });
    let widgetIDValidation = Validation.validateNumericField(widgetID, { emptyField: "Please select a widget", validField: "Please enter a valid widget id" });

    if (adminIDValidation['error'] || adminID == 0) {
        sendErrorResponse({ statusCode: adminIDValidation['statusCode'], message: adminIDValidation['message'] || Message.unAuthorize.message.adminIDReq, reply: reply });
        return;
    }
    if (widgetStatusValidation['error'] || !(widgetStatus.includes(status))) {
        sendErrorResponse({ statusCode: widgetStatusValidation['statusCode'], message: widgetStatusValidation['message'] || Message.widget.error.message.invalidStatus, reply: reply });
        return;
    }
    if (widgetIDValidation['error'] || widgetID == 0) {
        sendErrorResponse({ statusCode: widgetIDValidation['statusCode'], message: widgetIDValidation['message'] || Message.widget.error.message.widgetIDReq, reply: reply });
        return;
    }
    MasterService.updateWidgetStatus({ adminID, widgetID, status }).then(async response => {
        if (response) {
            sendResponse({
                statusCode: Message.widget.success.statusCode,
                message: Message.widget.success.message.updateWidgetStatus,
                data: generateResponseBody(response),
                reply: reply
            });
        } else {
            sendErrorResponse({
                statusCode: Message.widget.error.statusCode,
                message: Message.widget.error.message.somethingWentWrong,
                data: generateResponseBody(response),
                reply: reply
            });
        }
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

exports.getAllSiteSettings = (req, reply) => {

    MasterService.getAllSiteSettings().then(async response => {
        sendResponse({
            statusCode: Message.siteSetting.success.statusCode,
            message: Message.siteSetting.success.message.siteSettingsList,
            data: generateResponseBody(response),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

exports.updateSiteSettings = (req, reply) => {

    const { adminID } = JWT.verifyToken(req.headers.authorization.split(" ")[1]);
    const { settings } = req.body;

    let adminIDValidation = Validation.validateNumericField(adminID, { emptyField: "Please enter a admin id", validField: "Please enter a valid admin id" });
    let settingsValidation = Validation.validateField(settings, { emptyField: "Please enter the settings data" });

    if (adminIDValidation['error'] || adminID == 0) {
        sendErrorResponse({ statusCode: adminIDValidation['statusCode'], message: adminIDValidation['message'] || Message.unAuthorize.message.adminIDReq, reply: reply });
        return;
    } if (settingsValidation['error']) {
        sendErrorResponse({ statusCode: settingsValidation['statusCode'], message: settingsValidation['message'], reply: reply });
        return;
    }

    MasterService.updateSiteSettings({ adminID, settings }).then(async response => {
        sendResponse({
            statusCode: Message.siteSetting.success.statusCode,
            message: Message.siteSetting.success.message.updateSiteSettingStatus,
            data: generateResponseBody([]),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};