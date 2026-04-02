exports.validateEmail = (params = null, message = null) => {
    let response = { statusCode: 401, error: false, message: '' }
    let testString = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if (params == null || params == '' || params.trim() == '') {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message?.emptyField || 'Email cannot be empty';
        return response;
    } else if (testString.test(params)) {
        return response;
    } else {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message?.validField || 'Please enter a valid email';
        return response;
    }
}

exports.validateMobile = (params = null, message = null) => {
    let response = { statusCode: 401, error: false, message: '' }
    let testString = /^\d+$/;

    if (params == null || params == '') {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message?.emptyField || 'Mobile number cannot be empty';
        return response;
    } else if (params.toString().length != 10) {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message?.validField || 'Please enter a valid mobile number';
        return response;
    } else if (testString.test(params)) {
        return response;
    } else {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message?.validField || 'Please enter a valid mobile number';
        return response;
    }
}

exports.validatePassword = (params = null, message = null) => {
    let response = { statusCode: 401, error: false, message: '' }
    let testString = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)[a-zA-Z0-9!@#$%^&*()~¥=_+}{":;'?/>.<,`\-\|\[\]]{8,50}$/

    if (params == null || params == '' || params.trim() == '') {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message?.emptyField || 'Password cannot be empty';
        return response;
    } else if (testString.test(params)) {
        return response;
    } else {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message?.validField || 'Password must contain at least 8 character. It must include at least one uppercase (A-Z), one lowercase (a-z) and one number (0-9)';
        return response;
    }
}

exports.validateAlphaString = (params = null, message = null) => {
    let response = { statusCode: 401, error: false, message: '' }
    let testString = /^[A-Za-z\d\s]+$/;

    if (params == null || params == '' || params.trim() == '') {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message?.emptyField || 'Field cannot be empty';
        return response;
    } else if (testString.test(params)) {
        return response;
    } else {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message?.validField || 'Only alphabet are accepted';
        return response;
    }
}

exports.validateAlphaNumericString = (params = null, message = null) => {
    let response = { statusCode: 401, error: false, message: '' }
    let testString = /^[a-zA-Z0-9]+$/;

    if (params == null || params == '' || params.trim() == '') {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message?.emptyField || 'Field cannot be empty';
        return response;
    } else if (testString.test(params)) {
        return response;
    } else {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message?.validField || 'Only alphabet or numbers are accepted';
        return response;
    }
}

exports.validateGSTNumber = (params = null, message = null) => {
    let response = { error: false, message: '' }
    let testString = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

    if (params == null || params == '' || params.trim() == '') {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message.emptyField || 'Field cannot be empty';
        return response;
    } else if (testString.test(params)) {
        return response;
    } else {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message.validField || 'Please enter a valid GST number';
        return response;
    }
}

exports.validateField = (params = null, message = null) => {
    let response = { statusCode: 401, error: false, message: '' }

    if (params != null && params != '' && params.toString().trim() != '') {
        return response;
    } else {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message?.emptyField || 'Field cannot be empty';
        return response;
    }
};

exports.validateArray = (params = null, message = null) => {
    let response = { statusCode: 401, error: false, message: '' }

    if (params != null && params != '' && typeof params == "object") {
        return response;
    } else {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message?.validField || 'Invalid array';
        return response;
    }
};

exports.validateObject = (params = null, message = null) => {
    let response = { statusCode: 401, error: false, message: '' }

    if (params != null && params != '' && typeof params == "object") {
        return response;
    } else {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message?.validField || 'Invalid object';
        return response;
    }
};

exports.validateNumericField = (params = null, message = null) => {
    let response = { statusCode: 401, error: false, message: '' }

    if ((params != null && params != '' && !isNaN(params)) || params === 0) {
        return response;
    } else {
        response['statusCode'] = 401;
        response['error'] = true;
        response['message'] = message?.validField || 'Please enter only numeric value';
        return response;
    }
};

// check if a text field is empty or not
exports.isTextFieldNotEmpty = (params = null) => {

    if (params != '' && params != null && params != undefined && params != 'null' && params != 'undefined' && params != 'NULL' && params != '(NULL)') {

        return true;
    } else {

        return false;
    }
};

exports.validateName = (params = null, message = {}) => {
    let response = { error: false, message: '' };
    let testString = /^[a-zA-Z\s]+$/;

    if (params == null || params.trim() === '') {
        response.error = true;
        response.message = message.emptyField || 'Name cannot be empty';
        return response;
    } else if (testString.test(params)) {
        return response;
    } else {
        response.error = true;
        response.message = message.validField || 'Name can only contain alphabets and spaces';
        return response;
    }
};