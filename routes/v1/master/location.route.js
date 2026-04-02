const LocationController = require("../../../app/controllers/v1/master/location.controller");
const MODULE_BASE_URL = "master/";

module.exports = [
    {
        method: "GET",
        url: MODULE_BASE_URL + "reverse-geo-location",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: LocationController.getReverseGeoLocation,
    }, {
        method: "GET",
        url: MODULE_BASE_URL + "geo-location",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: LocationController.getGeoLocation,
    }
];