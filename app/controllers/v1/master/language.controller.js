const JWT = require('../../../middleware/jwt.middleware');
const { sendErrorResponse, sendResponse, generateResponseBody, sendAndWriteErrorResponse } = require('../../../../lib/serverResponse');
const Validation = require('../../../../lib/validation');
const { Message } = require('../../../../config/message');
const LanguageService = require('../../../services/v1/master/language.service');

// get the list of the languages - with pagination
exports.languagesList = (req, reply) => {

    const { searchFilter, statusFilter, page, limit } = req.query;
    // statusFilter - active/deleted
    LanguageService.languagesList({ searchFilter, statusFilter, page, limit }).then(async response => {
        sendResponse({
            statusCode: Message.language.success.statusCode,
            message: Message.language.success.message.languagesList,
            data: generateResponseBody(response),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

// get the list of the all languages - without pagination
exports.allLanguages = (req, reply) => {

    const { searchFilter, statusFilter } = req.query;
    // statusFilter - active/deleted
    LanguageService.allLanguages({ searchFilter, statusFilter }).then(async response => {
        sendResponse({
            statusCode: Message.language.success.statusCode,
            message: Message.language.success.message.languagesList,
            data: generateResponseBody(response),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

// Add a new language data
exports.addLanguageData = (req, reply) => {

    const { adminID } = JWT.verifyToken(req.headers.authorization.split(" ")[1]);
    const { languageName } = req.body;
    let adminIDValidation = Validation.validateNumericField(adminID, { validField: "Please enter a valid admin id" });
    let languageNameValidation = Validation.validateField(languageName, { emptyField: "Please enter the language name" });

    if (adminIDValidation['error'] || adminID == 0) {
        sendErrorResponse({ statusCode: adminIDValidation['statusCode'], message: adminIDValidation['message'] || Message.unAuthorize.message.adminIDReq, reply: reply });
        return;
    }
    if (languageNameValidation['error']) {
        sendErrorResponse({ statusCode: languageNameValidation['statusCode'], message: languageNameValidation['message'], reply: reply });
        return;
    }
    LanguageService.addLanguageData({ adminID, languageName }).then(async response => {
        if (response) {
            sendResponse({
                statusCode: Message.language.success.statusCode,
                message: Message.language.success.message.addLanguage,
                data: generateResponseBody(response),
                reply: reply
            });
        } else {
            sendErrorResponse({
                statusCode: Message.language.error.statusCode,
                message: Message.language.error.message.somethingWentWrong,
                data: generateResponseBody(response),
                reply: reply
            });
        }
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

// Edit a language details
exports.editLanguageData = (req, reply) => {

    const { adminID } = JWT.verifyToken(req.headers.authorization.split(" ")[1]);
    const { languageID, languageName } = req.body;
    let adminIDValidation = Validation.validateNumericField(adminID, { emptyField: "Please enter a admin id", validField: "Please enter a valid admin id" });
    let languageNameValidation = Validation.validateField(languageName, { emptyField: "Please enter the language name" });
    let languageIDValidation = Validation.validateNumericField(languageID, { emptyField: "Please select a language", validField: "Please enter a valid language id" });

    if (adminIDValidation['error'] || adminID == 0) {
        sendErrorResponse({ statusCode: adminIDValidation['statusCode'], message: adminIDValidation['message'] || Message.unAuthorize.message.adminIDReq, reply: reply });
        return;
    }
    if (languageNameValidation['error']) {
        sendErrorResponse({ statusCode: languageNameValidation['statusCode'], message: languageNameValidation['message'], reply: reply });
        return;
    }
    if (languageIDValidation['error'] || languageID == 0) {
        sendErrorResponse({ statusCode: languageIDValidation['statusCode'], message: languageIDValidation['message'] || Message.language.error.message.languageIDReq, reply: reply });
        return;
    }
    LanguageService.editLanguageData({ adminID, languageID, languageName }).then(async response => {
        if (response) {
            sendResponse({
                statusCode: Message.language.success.statusCode,
                message: Message.language.success.message.editLanguage,
                data: generateResponseBody(response),
                reply: reply
            });
        } else {
            sendErrorResponse({
                statusCode: Message.language.error.statusCode,
                message: Message.language.error.message.somethingWentWrong,
                data: generateResponseBody(response),
                reply: reply
            });
        }
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

// Update the language status
exports.updateLanguageStatus = (req, reply) => {

    const { adminID } = JWT.verifyToken(req.headers.authorization.split(" ")[1]);
    const { languageID, status } = req.body;
    const languageStatus = ['active', 'deleted'];

    let adminIDValidation = Validation.validateNumericField(adminID, { emptyField: "Please enter a admin id", validField: "Please enter a valid admin id" });
    let languageStatusValidation = Validation.validateField(status, { emptyField: "Please select the language status" });
    let languageIDValidation = Validation.validateNumericField(languageID, { emptyField: "Please select a language", validField: "Please enter a valid language id" });

    if (adminIDValidation['error'] || adminID == 0) {
        sendErrorResponse({ statusCode: adminIDValidation['statusCode'], message: adminIDValidation['message'] || Message.unAuthorize.message.adminIDReq, reply: reply });
        return;
    }
    if (languageStatusValidation['error'] || !(languageStatus.includes(status))) {
        sendErrorResponse({ statusCode: languageStatusValidation['statusCode'], message: languageStatusValidation['message'] || Message.language.error.message.invalidStatus, reply: reply });
        return;
    }
    if (languageIDValidation['error'] || languageID == 0) {
        sendErrorResponse({ statusCode: languageIDValidation['statusCode'], message: languageIDValidation['message'] || Message.language.error.message.languageIDReq, reply: reply });
        return;
    }
    LanguageService.updateLanguageStatus({ adminID, languageID, status }).then(async response => {
        if (response) {
            sendResponse({
                statusCode: Message.language.success.statusCode,
                message: Message.language.success.message.updateLanguageStatus,
                data: generateResponseBody(response),
                reply: reply
            });
        } else {
            sendErrorResponse({
                statusCode: Message.language.error.statusCode,
                message: Message.language.error.message.somethingWentWrong,
                data: generateResponseBody(response),
                reply: reply
            });
        }
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

// Get all the languages labels
exports.getAllLanguageLabels = (req, reply) => {

    LanguageService.getAllLanguageLabels().then(async response => {
        sendResponse({
            statusCode: Message.language.success.statusCode,
            message: Message.language.success.message.languagesLabels,
            data: generateResponseBody(response),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

// Update the language labels
exports.updateLanguageLabel = (req, reply) => {

    const { adminID } = JWT.verifyToken(req.headers.authorization.split(" ")[1]);
    const { languageTranslationID, label, translation } = req.body;

    let adminIDValidation = Validation.validateNumericField(adminID, { emptyField: "Please enter a admin id", validField: "Please enter a valid admin id" });
    let languageTranslationIDValidation = Validation.validateNumericField(languageTranslationID, { emptyField: "Please enter a language translation ID", validField: "Please enter a valid language translation ID" });
    let labelValidation = Validation.validateField(label, { emptyField: "Please enter the label" });
    let translationValidation = Validation.validateField(translation, { emptyField: "Please enter the translation data" });

    if (adminIDValidation['error'] || adminID == 0) {
        sendErrorResponse({ statusCode: adminIDValidation['statusCode'], message: adminIDValidation['message'] || Message.unAuthorize.message.adminIDReq, reply: reply });
        return;
    } if (languageTranslationIDValidation['error'] || languageTranslationID == 0) {
        sendErrorResponse({ statusCode: languageTranslationIDValidation['statusCode'], message: languageTranslationIDValidation['message'] || Message.language.error.message.languageTranslationIDReq, reply: reply });
        return;
    } if (labelValidation['error']) {
        sendErrorResponse({ statusCode: labelValidation['statusCode'], message: labelValidation['message'], reply: reply });
        return;
    } if (translationValidation['error']) {
        sendErrorResponse({ statusCode: translationValidation['statusCode'], message: translationValidation['message'], reply: reply });
        return;
    }

    LanguageService.updateLanguageLabel({ adminID, languageTranslationID, label, translation }).then(async response => {
        sendResponse({
            statusCode: Message.language.success.statusCode,
            message: Message.language.success.message.languageTranslationLabels,
            data: generateResponseBody([]),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

// Add a new language translation label
exports.addLanguageTranslationLabel = (req, reply) => {

    const { adminID } = JWT.verifyToken(req.headers.authorization.split(" ")[1]);
    const { label, translation } = req.body;

    let adminIDValidation = Validation.validateNumericField(adminID, { emptyField: "Please enter a admin id", validField: "Please enter a valid admin id" });
    let labelValidation = Validation.validateField(label, { emptyField: "Please enter the label" });
    let translationValidation = Validation.validateField(translation, { emptyField: "Please enter the translation data" });

    if (adminIDValidation['error'] || adminID == 0) {
        sendErrorResponse({ statusCode: adminIDValidation['statusCode'], message: adminIDValidation['message'] || Message.unAuthorize.message.adminIDReq, reply: reply });
        return;
    } if (labelValidation['error']) {
        sendErrorResponse({ statusCode: labelValidation['statusCode'], message: labelValidation['message'], reply: reply });
        return;
    } if (translationValidation['error']) {
        sendErrorResponse({ statusCode: translationValidation['statusCode'], message: translationValidation['message'], reply: reply });
        return;
    }

    LanguageService.addLanguageTranslationLabel({ adminID, label, translation }).then(async response => {
        sendResponse({
            statusCode: Message.language.success.statusCode,
            message: Message.language.success.message.addLanguageTranslationLable,
            data: generateResponseBody([]),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};
