const LanguageController = require("../../../app/controllers/v1/master/language.controller");
const MODULE_BASE_URL = "master/";

module.exports = [
    {
        method: "GET",
        url: MODULE_BASE_URL + "languages",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: LanguageController.languagesList,
    }, {
        method: "GET",
        url: MODULE_BASE_URL + "all-languages",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: LanguageController.allLanguages,
    }, {
        method: "POST",
        url: MODULE_BASE_URL + "add-language",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: LanguageController.addLanguageData,
    }, {
        method: "POST",
        url: MODULE_BASE_URL + "edit-language",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: LanguageController.editLanguageData,
    }, {
        method: "POST",
        url: MODULE_BASE_URL + "update-language-status",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: LanguageController.updateLanguageStatus,
    }, {
        method: "GET",
        url: MODULE_BASE_URL + "languages-translation-label",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: LanguageController.getAllLanguageLabels,
    }, {
        method: "POST",
        url: MODULE_BASE_URL + "update-language-translation-label",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: LanguageController.updateLanguageLabel,
    }, {
        method: "POST",
        url: MODULE_BASE_URL + "add-language-translation-label",
        config: { bypassJWT: false, checkRole: ['super_admin', 'sub_admin'] },
        handler: LanguageController.addLanguageTranslationLabel,
    }
];