const MasterController = require("../../../app/controllers/v1/master/master.controller");
const MODULE_BASE_URL = "master/";

module.exports = [
    {
        method: "GET",
        url: MODULE_BASE_URL + "countries",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: MasterController.countryList,
    }, {
        method: "GET",
        url: MODULE_BASE_URL + "states",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: MasterController.stateList,
    }, {
        method: "GET",
        url: MODULE_BASE_URL + "cities",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: MasterController.cityList,
    },

    {
        method: "GET",
        url: MODULE_BASE_URL + "site-settings",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: MasterController.getAllSiteSettings,
    }, {
        method: "POST",
        url: MODULE_BASE_URL + "update-site-settings",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: MasterController.updateSiteSettings,
    },
];