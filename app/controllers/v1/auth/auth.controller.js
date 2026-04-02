const JWT = require('../../../middleware/jwt.middleware');
const { sendErrorResponse, sendResponse, generateResponseBody, sendAndWriteErrorResponse } = require('../../../../lib/serverResponse');
const Validation = require('../../../../lib/validation');
const { Message } = require('../../../../config/message');
const Enums = require('../../../../lib/enums');
const AuthService = require('../../../services/v1/auth/auth.service');
const MailService = require('../../../services/v1/mail.service');

// admin login
exports.login = (req, reply) => {
    
    const { email, password, deviceType, deviceIP, appVersion, deviceID, deviceToken } = req.body;
    //deviceType - iOS/android/web
    let emailValidation = Validation.validateEmail(email, { emptyField: "Please enter your email address" });
    let passwordValidation = Validation.validateField(password, { emptyField: "Please enter the password" });
    
    if (emailValidation['error']) {
        sendErrorResponse({ statusCode: emailValidation['statusCode'], message: emailValidation['message'], reply: reply });
        return;
    }
    if (passwordValidation['error']) {
        sendErrorResponse({ statusCode: passwordValidation['statusCode'], message: passwordValidation['message'], reply: reply });
        return;
    }

    AuthService.login({ email, password, deviceType, deviceIP, appVersion, deviceID, deviceToken }).then(async response => {
        
        if (response.status === Enums.enmUserStatus.active) {
            const token = JWT.generateToken({ adminID: response.adminID, adminEmail: response.adminEmail, adminRole: response.adminRole, subAdminRole: response.subAdminRole })
            response["token"] = token;

            sendResponse({
                statusCode: Message.login.success.statusCode,
                message: Message.login.success.message,
                data: generateResponseBody(response),
                reply: reply
            });
        } else if (response.status === Enums.enmUserStatus.blocked) {
            sendErrorResponse({
                statusCode: Message.login.error.statusCode,
                message: Message.login.error.message.blocked,
                data: generateResponseBody({ status: response.status }),
                reply: reply
            });
        } else if (response.status === Enums.enmUserStatus.deleted) {
            sendErrorResponse({
                statusCode: Message.login.error.statusCode,
                message: Message.login.error.message.deleted,
                data: generateResponseBody({ status: response.status }),
                reply: reply
            });
        } else if (response.status === Enums.enmUserStatus.pending) {
            sendErrorResponse({
                statusCode: Message.login.error.statusCode,
                message: Message.login.error.message.pending,
                data: generateResponseBody({ status: response.status }),
                reply: reply
            });
        }
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

exports.forgotPassword = (req, reply) => {
    
    const { email } = req.body;
    let emailValidation = Validation.validateEmail(email, { emptyField: "Please enter your email address" });
    if (emailValidation['error']) {
        sendErrorResponse({ statusCode: emailValidation['statusCode'], message: emailValidation['message'], reply: reply });
        return;
    }    
    AuthService.forgotPassword({ email }).then(async response => {
        if (response) {
            if (response.email) {
                MailService.resetPasswordLink({ ADMIN_EMAIL_ADDRESS: response.email, RESET_TOKEN: response.resetToken, ADMIN_NAME: response.adminFullName }).then(mailResponse => {
                    console.log(mailResponse)
                }).catch(error => {
                    console.log("Mail error", error)
                    sendAndWriteErrorResponse({ error: error, reply: reply })
                })
            }
            sendResponse({
                statusCode: Message.forgotPassword.success.statusCode,
                message: Message.forgotPassword.success.message,
                data: generateResponseBody(response),
                reply: reply
            });
        } else {
            sendResponse({
                statusCode: Message.forgotPassword.error.statusCode,
                message: Message.forgotPassword.error.message.notFound,
                data: generateResponseBody(response),
                reply: reply
            });
        }
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

exports.resetPassword = (req, reply) => {
    
    const { email, resetToken, password, confirmPassword } = req.body;
    let emailValidation = Validation.validateEmail(email, { emptyField: "Please enter your email address" });
    let resetTokenValidation = Validation.validateField(resetToken, { emptyField: "Please enter the reset token" });
    let passwordValidation = Validation.validatePassword(password, { emptyField: "Please enter the password" });
    let confirmPasswordValidation = Validation.validatePassword(confirmPassword, { emptyField: "Please enter the confirm password" });

    if (emailValidation['error']) {
        sendErrorResponse({ statusCode: emailValidation['statusCode'], message: emailValidation['message'], reply: reply });
        return;
    }
    if (resetTokenValidation['error']) {
        sendErrorResponse({ statusCode: resetTokenValidation['statusCode'], message: resetTokenValidation['message'], reply: reply });
        return;
    }
    if (passwordValidation['error']) {
        sendErrorResponse({ statusCode: passwordValidation['statusCode'], message: passwordValidation['message'], reply: reply });
        return;
    }
    if (confirmPasswordValidation['error']) {
        sendErrorResponse({ statusCode: confirmPasswordValidation['statusCode'], message: confirmPasswordValidation['message'], reply: reply });
        return;
    }
    if (password != confirmPassword) {
        sendErrorResponse({ statusCode: confirmPasswordValidation['statusCode'], message: 'Confirm password should match password', reply: reply });
        return;
    }
    
    AuthService.resetPassword({ email, resetToken, password }).then(async response => {
        if (response) {
            if (response.email) {
                MailService.resetPasswordCompleted({ ADMIN_EMAIL_ADDRESS: response.email, ADMIN_NAME: response.adminName }).then(mailResponse => {
                    console.log(mailResponse)
                }).catch(error => {
                    console.log("Mail error", error)
                    sendAndWriteErrorResponse({ error: error, reply: reply })
                })
            }
            sendResponse({
                statusCode: Message.resetPassword.success.statusCode,
                message: Message.resetPassword.success.message,
                data: generateResponseBody(response),
                reply: reply
            });
        } else {
            sendResponse({
                statusCode: Message.resetPassword.error.statusCode,
                message: Message.resetPassword.error.message.notFound,
                data: generateResponseBody(response),
                reply: reply
            });
        }
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

exports.logout = async (req, reply) => {
    
    const { adminID } = JWT.verifyToken(req.headers.authorization.split(" ")[1]);
    const { deviceType, deviceIP, appVersion, deviceID } = req.body;
    let adminIDValidation = Validation.validateNumericField(adminID, { validField: "Please enter a valid admin id" });
    let deviceIDValidation = Validation.validateField(deviceID, { emptyField: "Please enter a valid device id" });

    if (adminIDValidation['error'] || adminID == 0) {
        sendErrorResponse({ statusCode: adminIDValidation['statusCode'], message: adminIDValidation['message'] || Message.unAuthorize.message.adminIDReq, reply: reply });
        return;
    }
    if (deviceIDValidation['error']) {
        sendErrorResponse({ statusCode: deviceIDValidation['statusCode'], message: deviceIDValidation['message'], reply: reply });
        return;
    }
    
    AuthService.logout({ adminID, deviceType, deviceIP, appVersion, deviceID }).then(response => {
        sendResponse({
            statusCode: Message.success.statusCode,
            message: Message.logout.success.message,
            data: generateResponseBody(response),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
}

exports.refreshDeviceToken = async (req, reply) => {
    
    const { adminID } = JWT.verifyToken(req.headers.authorization.split(" ")[1]);
    const { deviceToken, deviceID } = req.body;

    let adminIDValidation = Validation.validateNumericField(adminID, { validField: "Please enter a valid admin id" });
    let deviceIDValidation = Validation.validateField(deviceID, { emptyField: "Please enter a valid device id" });

    if (adminIDValidation['error'] || adminID == 0) {
        sendErrorResponse({ statusCode: adminIDValidation['statusCode'], message: adminIDValidation['message'] || Message.unAuthorize.message.adminIDReq, reply: reply });
        return;
    } if (deviceIDValidation['error']) {
        sendErrorResponse({ statusCode: deviceIDValidation['statusCode'], message: deviceIDValidation['message'], reply: reply });
        return;
    }

    AuthService.refreshDeviceToken({ adminID, deviceToken, deviceID }).then(response => {
        sendResponse({
            statusCode: Message.success.statusCode,
            message: Message.success.message,
            data: generateResponseBody(response),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
}