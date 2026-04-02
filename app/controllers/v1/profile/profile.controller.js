const JWT = require('../../../middleware/jwt.middleware');
const { sendErrorResponse, sendResponse, generateResponseBody, sendAndWriteErrorResponse } = require('../../../../lib/serverResponse');
const Validation = require('../../../../lib/validation');
const { Message } = require('../../../../config/message');
const ProfileService = require('../../../services/v1/profile/profile.service');

// Update admin profile
exports.updateProfile = (req, reply) => {
    
    const { adminID } = JWT.verifyToken(req.headers.authorization.split(" ")[1]);
    const { fullName, mobile, email, dob, gender } = req.body;
    // email address will be unique
    let adminIDValidation = Validation.validateNumericField(adminID, { validField: "Please enter a valid admin id" });
    let fullNameValidation = Validation.validateField(fullName, { emptyField: "Please enter the name" });
    let mobileValidation = Validation.validateMobile(mobile, { emptyField: "Please enter the mobile number" });
    let emailValidation = Validation.validateEmail(email, { emptyField: "Please enter your email address" });
    
    if (adminIDValidation['error'] || adminID == 0) {
        sendErrorResponse({ statusCode: adminIDValidation['statusCode'], message: adminIDValidation['message'] || Message.unAuthorize.message.adminIDReq, reply: reply });
        return;
    }
    if (fullNameValidation['error']) {
        sendErrorResponse({ statusCode: fullNameValidation['statusCode'], message: fullNameValidation['message'], reply: reply });
        return;
    }
    if (mobileValidation['error']) {
        sendErrorResponse({ statusCode: mobileValidation['statusCode'], message: mobileValidation['message'], reply: reply });
        return;
    }
    if (emailValidation['error']) {
        sendErrorResponse({ statusCode: emailValidation['statusCode'], message: emailValidation['message'], reply: reply });
        return;
    }

    ProfileService.updateProfile({ adminID, fullName, mobile, email, dob, gender }).then(async response => {
        sendResponse({
            statusCode: Message.profile.success.statusCode,
            message: Message.profile.success.message,
            data: generateResponseBody(response),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

// Update profile avatar
exports.updateAdminAvatar = (req, reply) => {
    
    try {
        const adminAvatar = req.files;
        const { adminID } = JWT.verifyToken(req.headers.authorization.split(" ")[1]);
        let adminIDValidation = Validation.validateNumericField(adminID, { validField: "Please enter a valid admin id" });
        let avatarValidation = Validation.validateField(adminAvatar, { emptyField: "Please select an avatar" });
        
        if (adminIDValidation['error'] || adminID == 0) {
            sendErrorResponse({ statusCode: adminIDValidation['statusCode'], message: adminIDValidation['message'] || Message.unAuthorize.message.adminIDReq, reply: reply });
            return;
        }
        if  (avatarValidation['error']) {
            sendErrorResponse({ statusCode: avatarValidation['statusCode'], message: avatarValidation['message'], reply: reply });
            return;
        }
        
        ProfileService.updateAdminAvatar({ adminID: adminID, adminAvatar: adminAvatar[0] }).then(async response => {
            if(response) {
                sendResponse({
                    statusCode: Message.profile.success.statusCode,
                    message: Message.profile.success.adminAvatar,
                    data: generateResponseBody(response),
                    reply: reply
                });
            } else {    
                sendErrorResponse({
                    statusCode: Message.profile.error.statusCode,
                    message: Message.profile.error.message.somethingWrong,
                    data: generateResponseBody(response),
                    reply: reply
                });
            }
        }).catch(error => {
            sendAndWriteErrorResponse({ error: error, reply: reply });
        })
    } catch (error) {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    }
};

// Update admin Password
exports.updatePassword = (req, reply) => {
    
    const { adminID } = JWT.verifyToken(req.headers.authorization.split(" ")[1]);
    const { password, confirmPassword } = req.body;
    let adminIDValidation = Validation.validateNumericField(adminID, { validField: "Please enter a valid admin id" });
    let passwordValidation = Validation.validatePassword(password, { emptyField: "Please enter the password" });
    let confirmPasswordValidation = Validation.validatePassword(confirmPassword, { emptyField: "Please enter the confirm password" });

    if (adminIDValidation['error'] || adminID == 0) {
        sendErrorResponse({ statusCode: adminIDValidation['statusCode'], message: adminIDValidation['message'] || Message.unAuthorize.message.adminIDReq, reply: reply });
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
    
    ProfileService.updatePassword({ adminID, password }).then(async response => {
        sendResponse({
            statusCode: Message.resetPassword.success.statusCode,
            message: Message.resetPassword.success.message,
            data: generateResponseBody(response),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};

// Get the admin profile details
exports.profileDetails = (req, reply) => {
    
    const { adminID } = JWT.verifyToken(req.headers.authorization.split(" ")[1]);
    let adminIDValidation = Validation.validateNumericField(adminID, { validField: "Please enter a valid admin ID" });
    if (adminIDValidation['error'] || adminID == 0) {
        sendErrorResponse({ statusCode: adminIDValidation['statusCode'], message: adminIDValidation['message'] || Message.unAuthorize.message.adminIDReq, reply: reply });
        return;
    }
    ProfileService.profileDetails({ adminID }).then(async response => {
        sendResponse({
            statusCode: Message.profile.success.statusCode,
            message: Message.profile.success.profileDetails,
            data: generateResponseBody(response),
            reply: reply
        });
    }).catch(error => {
        sendAndWriteErrorResponse({ error: error, reply: reply });
    })
};