const AuthController = require("../../../app/controllers/v1/auth/auth.controller");
const MODULE_BASE_URL = "auth/";

module.exports = [
    {
        method: "POST",
        url: MODULE_BASE_URL + "login",
        config: { bypassJWT: true },
        handler: AuthController.login,
    }, {
        method: "POST",
        url: MODULE_BASE_URL + "forgot-password",
        config: { bypassJWT: true },
        handler: AuthController.forgotPassword,
    }, {
        method: "POST",
        url: MODULE_BASE_URL + "reset-password",
        config: { bypassJWT: true },
        handler: AuthController.resetPassword,
    }, {
        method: "POST",
        url: MODULE_BASE_URL + "logout",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: AuthController.logout,
    }, {
        method: "POST",
        url: MODULE_BASE_URL + "refresh-device-token",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: AuthController.refreshDeviceToken,
    }
];