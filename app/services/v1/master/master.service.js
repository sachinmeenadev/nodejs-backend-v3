const MySQLConnection = require('../../../../database/mysql.connection');
const Enums = require('../../../../lib/enums');
const Dates = require('../../../../lib/date');

// get the list of the active countries 
exports.countryList = () => {
    return new Promise(async function (resolve, reject) {

        let SQLQuery = `SELECT id, sortname, phonecode, country_name from countries WHERE is_deleted = 0`;
        MySQLConnection.ExecuteSelectQuery(SQLQuery).then(async response => {
            resolve(response);
        }).catch(error => { reject(error); });
    });
};

// get state of the active states list 
exports.stateList = ({ countryID }) => {
    return new Promise(async function (resolve, reject) {

        let SQLQuery = `SELECT id, state_name from states WHERE country_id = '${countryID}' AND is_deleted = 0`;
        MySQLConnection.ExecuteSelectQuery(SQLQuery).then(async response => {
            resolve(response);
        }).catch(error => { reject(error); });
    });
};

// get the list of the cities
exports.cityList = ({ countryID, stateID }) => {
    return new Promise(async function (resolve, reject) {

        let SQLQuery = `SELECT id, city_name, slug from cities WHERE country_id = '${countryID}' AND state_id = '${stateID}' AND is_deleted = 0`;
        MySQLConnection.ExecuteSelectQuery(SQLQuery).then(async response => {
            resolve(response);
        }).catch(error => { reject(error); });
    });
};

// get the list of the all site settings
exports.getAllSiteSettings = () => {
    return new Promise(async function (resolve, reject) {

        // status - active/deleted
        let masterServiceDataSQLQry = `SELECT * FROM site_settings`;

        MySQLConnection.ExecuteSelectQuery(masterServiceDataSQLQry).then(async response => {
            resolve(response);
        }).catch(error => { reject(error) });
    });
};

// Update all site settings
exports.updateSiteSettings = ({ adminID = 0, settings = [] }) => {
    return new Promise(async function (resolve, reject) {

        const timeStamp = Dates.getUTCTimestamp();

        Promise.all(settings.map(async (item, index) => {
            let SQLQuery = `UPDATE site_settings 
            SET 
            setting_title = '${item.setting_title}', 
            data_value = '${item.data_value}', 
            description = '${item.description}', 
            updated_at = '${timeStamp}', updated_by = ${adminID}, updated_by_user_type = '${Enums.enmUserTypes.admin}'
            WHERE setting_title_key = '${item.setting_title_key}'`;
            await MySQLConnection.ExecuteUpdateQuery(SQLQuery).then(async response => {

            }).catch(error => { reject(error); });

            if (index == settings.length - 1) {
                resolve([]);
            }
        }))

    });
};