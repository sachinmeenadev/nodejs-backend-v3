exports.enmDateFormat = Object.freeze({
    "DDMMYYYY": "DD/MM/YYYY",
    "DashDDMMYYYY": "DD-MM-YYYY",
    "DashYYYYMMDD": "YYYY-MM-DD",
    "MMMDDYYYY": "MMM DD, YYYY",
    "DDMMMYYYY": "DD MMM, YYYY"
});

exports.enmStatus = Object.freeze({
    "pending": "pending",
    "active": "active",
    "inActive": "in_active",
    "deleted": "deleted"
})

exports.enmUserStatus = Object.freeze({
    "pending": "pending",
    "active": "active",
    "inactive": "inactive",
    "deleted": "deleted",
    "blocked": "blocked",
    "approved": "approved",
    "rejected": "rejected"
})

exports.enmNotificationReadStatus = Object.freeze({
    "read": "read",
    "unread": "unread"
});

exports.enmAccessActionType = Object.freeze({
    "login": "login",
    "logout": "logout"
});

exports.enmDeviceType = Object.freeze({
    "iOS": "iOS",
    "android": "android",
    "web": "web"
});

exports.enmUserTypes = Object.freeze({
    "admin": "admin",
    "customer": "customer",
})