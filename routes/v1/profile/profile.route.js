const multer = require('fastify-multer')
const storage = multer.memoryStorage()
const upload = multer({ storage: storage })
const ProfileController = require("../../../app/controllers/v1/profile/profile.controller");

const MODULE_BASE_URL = "profile/";

module.exports = [
    {
        method: "POST",
        url: MODULE_BASE_URL + "update-profile",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: ProfileController.updateProfile,
    }, {
        method: "POST",
        url: MODULE_BASE_URL + "update-admin-avatar",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        preHandler: upload.any(),
        handler: ProfileController.updateAdminAvatar,
    }, {
        method: "GET",
        url: MODULE_BASE_URL + "admin-profile-details",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: ProfileController.profileDetails,
    }, {
        method: "POST",
        url: MODULE_BASE_URL + "update-password",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: ProfileController.updatePassword,
    }
];