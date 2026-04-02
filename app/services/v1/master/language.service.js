const { Config } = require('../../../../config/config');
const MySQLConnection = require('../../../../database/mysql.connection');
const Validation = require('../../../../lib/validation');
const { Message } = require('../../../../config/message');
const Utils = require('../../../../lib/util');
const Enums = require('../../../../lib/enums');
const Dates = require('../../../../lib/date');


// get the list of the languages - with pagination and filters
exports.languagesList = ({ searchFilter = "", statusFilter = "", page = 1, limit = Config.pagination.defaultLimit }) => {
    return new Promise(async function (resolve, reject) {

        if (Validation.isTextFieldNotEmpty(searchFilter)) {
            searchFilter = Utils.mysqlRealEscapeString(searchFilter);
        }
        if (Validation.isTextFieldNotEmpty(statusFilter)) {
            statusFilter = Utils.mysqlRealEscapeString(statusFilter);
        }
        // status - active/deleted
        let masterLanguageDataSQLQry = `SELECT id, language_name, slug, is_deleted, created_at, created_by, updated_at, updated_by FROM master_languages WHERE 1=1`;
        let paginationQuery = `SELECT COUNT(*) FROM master_languages WHERE 1=1`;

        if (Validation.isTextFieldNotEmpty(statusFilter)) {
            if (statusFilter == 'active') {
                masterLanguageDataSQLQry += ` AND is_deleted = 0`;
                paginationQuery += ` AND is_deleted = 0`;
            } else if (statusFilter == 'deleted') {
                masterLanguageDataSQLQry += ` AND is_deleted = 1`;
                paginationQuery += ` AND is_deleted = 1`;
            }
        }
        if (Validation.isTextFieldNotEmpty(searchFilter)) {
            masterLanguageDataSQLQry += ` AND language_name LIKE '%${searchFilter}%'`;
            paginationQuery += ` AND language_name LIKE '%${searchFilter}%'`;
        }
        masterLanguageDataSQLQry += ` ORDER BY id DESC`;

        MySQLConnection.ExecuteSelectQuery(paginationQuery).then(async paginationResponse => {
            if (limit == 0) {
                limit = paginationResponse != null && paginationResponse.length > 0 ? paginationResponse[0]["COUNT(*)"] : 0;
            }
            MySQLConnection.ExecuteSelectQuery(masterLanguageDataSQLQry + ` LIMIT ${(page - 1) * limit},${limit}`).then(async response => {
                resolve(Utils.getPagingData(response, paginationResponse, page, limit));
            }).catch(error => { reject(error) });
        }).catch(error => { reject(error); });
    });
};

// get the list of the all languages - without pagination
exports.allLanguages = ({ searchFilter = "", statusFilter = "" }) => {
    return new Promise(async function (resolve, reject) {

        if (Validation.isTextFieldNotEmpty(searchFilter)) {
            searchFilter = Utils.mysqlRealEscapeString(searchFilter);
        }
        if (Validation.isTextFieldNotEmpty(statusFilter)) {
            statusFilter = Utils.mysqlRealEscapeString(statusFilter);
        }
        // status - active/deleted
        let masterLanguageDataSQLQry = `SELECT id, language_name, slug, is_deleted, created_at, created_by, updated_at, updated_by FROM master_languages WHERE 1=1`;

        if (Validation.isTextFieldNotEmpty(statusFilter)) {
            if (statusFilter == 'active') {
                masterLanguageDataSQLQry += ` AND is_deleted = 0`;
            } else if (statusFilter == 'deleted') {
                masterLanguageDataSQLQry += ` AND is_deleted = 1`;
            }
        }
        if (Validation.isTextFieldNotEmpty(searchFilter)) {
            masterLanguageDataSQLQry += ` AND language_name LIKE '%${searchFilter}%'`;
        }
        masterLanguageDataSQLQry += ` ORDER BY id DESC`;

        MySQLConnection.ExecuteSelectQuery(masterLanguageDataSQLQry).then(async response => {
            resolve(response);
        }).catch(error => { reject(error) });
    });
};

// Add a new language
exports.addLanguageData = ({ adminID = 0, languageName = "" }) => {
    return new Promise(async function (resolve, reject) {

        let languageNameSlug = "";
        if (Validation.isTextFieldNotEmpty(languageName)) {
            languageName = Utils.mysqlRealEscapeString(languageName);
            languageNameSlug = Utils.convertToSlug(languageName);
        }
        let checkMasterDataSQLQry = `SELECT COUNT(*) AS languageCount FROM master_languages WHERE slug = '${languageNameSlug}'`;
        MySQLConnection.ExecuteSelectQuery(checkMasterDataSQLQry).then(async checkLanguageRes => {

            if (checkLanguageRes[0]['languageCount'] == 0) {
                const timeStamp = Dates.getUTCTimestamp();
                let masterLanguageDataSQLQry = `INSERT INTO master_languages (language_name, slug, created_at, created_by, created_by_user_type, updated_at) VALUES ('${languageName}', '${languageNameSlug}', '${timeStamp}', '${adminID}', '${Enums.enmUserTypes.admin}', '${timeStamp}')`;
                MySQLConnection.ExecuteInsertQuery(masterLanguageDataSQLQry).then(async response => {
                    resolve([]);
                }).catch(error => { reject(error) });
            } else {
                reject({
                    success: false,
                    statusCode: Message.language.error.statusCode,
                    message: Message.language.error.message.sameLanguageName,
                    data: null
                });
            }
        })
    });
};

// Edit a language details
exports.editLanguageData = ({ adminID = 0, languageID = 0, languageName = "" }) => {
    return new Promise(async function (resolve, reject) {

        let languageNameSlug = "";
        if (Validation.isTextFieldNotEmpty(languageName)) {
            languageName = Utils.mysqlRealEscapeString(languageName);
            languageNameSlug = Utils.convertToSlug(languageName);
        }

        let checkMasterDataSQLQry = `SELECT COUNT(*) AS languageCount FROM master_languages WHERE slug = '${languageNameSlug}' AND id != ${languageID}`;
        MySQLConnection.ExecuteSelectQuery(checkMasterDataSQLQry).then(async checkLanguageRes => {

            if (checkLanguageRes[0]['languageCount'] == 0) {
                const timeStamp = Dates.getUTCTimestamp();
                let masterLanguageDataSQLQry = `UPDATE master_languages SET language_name = '${languageName}', slug = '${languageNameSlug}', updated_at = '${timeStamp}', updated_by = ${adminID}, updated_by_user_type = '${Enums.enmUserTypes.admin}' WHERE id = ${languageID}`;
                MySQLConnection.ExecuteUpdateQuery(masterLanguageDataSQLQry).then(async response => {
                    resolve([]);
                }).catch(error => { reject(error) });
            } else {
                reject({
                    success: false,
                    statusCode: Message.language.error.statusCode,
                    message: Message.language.error.message.sameLanguageName,
                    data: null
                });
            }
        })
    });
};

// Update the language status - mark as deleted/mark as active
exports.updateLanguageStatus = ({ adminID = 0, languageID = 0, status = "" }) => {
    return new Promise(async function (resolve, reject) {

        const timeStamp = Dates.getUTCTimestamp();
        let masterLanguageDataSQLQry = `UPDATE master_languages SET updated_at = '${timeStamp}', updated_by = ${adminID}, updated_by_user_type = '${Enums.enmUserTypes.admin}' WHERE id = ${languageID}`;
        if (status == `${Enums.enmStatus.active}`) {
            masterLanguageDataSQLQry = `UPDATE master_languages SET is_deleted = 0, updated_at = '${timeStamp}', updated_by = ${adminID}, updated_by_user_type = '${Enums.enmUserTypes.admin}' WHERE id = ${languageID}`;
        } else if (status == `${Enums.enmStatus.deleted}`) {
            masterLanguageDataSQLQry = `UPDATE master_languages SET is_deleted = 1, updated_at = '${timeStamp}', updated_by = ${adminID}, updated_by_user_type = '${Enums.enmUserTypes.admin}' WHERE id = ${languageID}`;
        }
        MySQLConnection.ExecuteUpdateQuery(masterLanguageDataSQLQry).then(async response => {
            resolve([]);
        }).catch(error => { reject(error) });
    });
};

// Get all the languages labels
exports.getAllLanguageLabels = () => {
    return new Promise(async function (resolve, reject) {

        let SQLQuery = `SELECT * FROM language_translations`;
        MySQLConnection.ExecuteSelectQuery(SQLQuery).then(async response => {
            await Promise.all(response?.map(async languageResData => {
                if (Validation.isTextFieldNotEmpty(languageResData['translation'])) {
                    languageResData['translation'] = JSON.parse(languageResData['translation']);
                }
            }))
            resolve(response);
        }).catch(error => { reject(error); });
    });
};

// Update all the languages labels
exports.updateLanguageLabel = ({ adminID = 0, languageTranslationID = 0, label = "", translation = "" }) => {
    return new Promise(async function (resolve, reject) {

        const timeStamp = Dates.getUTCTimestamp();
        if (Validation.isTextFieldNotEmpty(translation)) {
            translation = JSON.stringify(translation);
            translation = Utils.mysqlRealEscapeString(translation);
        }
        if (Validation.isTextFieldNotEmpty(label)) {
            label = Utils.mysqlRealEscapeString(label);
        }
        let SQLQuery = `UPDATE language_translations SET label = '${label}', translation = '${translation}', updated_by = '${adminID}', updated_at = '${timeStamp}', updated_by_user_type = '${Enums.enmUserTypes.admin}' WHERE id = '${languageTranslationID}'`;
        MySQLConnection.ExecuteUpdateQuery(SQLQuery).then(async response => {
            resolve([]);
        }).catch(error => { reject(error); });
    });
};

// Add new language translation labels
exports.addLanguageTranslationLabel = ({ adminID = 0, label = "", translation = "" }) => {
    return new Promise(async function (resolve, reject) {

        if (Validation.isTextFieldNotEmpty(translation)) {
            translation = JSON.stringify(translation);
            translation = Utils.mysqlRealEscapeString(translation);
        }
        if (Validation.isTextFieldNotEmpty(label)) {
            label = Utils.mysqlRealEscapeString(label);
        }
        const timeStamp = Dates.getUTCTimestamp();

        let SQLQuery = `INSERT INTO language_translations (label, translation, created_by, created_at, created_by_user_type, updated_at) VALUES ('${label}', '${translation}', '${adminID}', '${timeStamp}', '${Enums.enmUserTypes.admin}', '${timeStamp}')`;
        MySQLConnection.ExecuteInsertQuery(SQLQuery).then(async response => {
            resolve([]);
        }).catch(error => { reject(error); });
    });
};