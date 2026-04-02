const MySQLConnection = require('../../../../database/mysql.connection');
const Dates = require('../../../../lib/date');
const Enums = require('../../../../lib/enums');

// create admin device
exports.createDevice = ({ adminID, deviceType, deviceToken, deviceID, deviceIP, appVersion }) => {
    return new Promise(function (resolve, reject) {

        let timeStamp = Dates.getUTCTimestamp();
        let SQLQuery = `INSERT INTO admin_devices (admin_id, device_id, device_ip, device_token, device_type, app_version, created_at, created_by, created_by_user_type, updated_at) VALUES ('${adminID}', '${deviceID}', '${deviceIP}', '${deviceToken}', '${deviceType}', '${appVersion}', '${timeStamp}', '${adminID}', '${Enums.enmUserTypes.admin}', '${timeStamp}')`;
        MySQLConnection.ExecuteInsertQuery(SQLQuery).then(response => {
            resolve(response);
        }).catch(error => { reject(error) });
    })
};

// create admin login/logout logs
exports.createAccessLog = ({ adminID, deviceIP, deviceType, actionType, appVersion, deviceID }) => {
    return new Promise(function (resolve, reject) {
        //actionType - login/logout
        let timeStamp = Dates.getUTCTimestamp();
        let SQLQuery = `INSERT INTO admin_access_logs (admin_id, device_ip, device_type, action_type,app_version, device_id, created_at, created_by, created_by_user_type, updated_at) VALUES ('${adminID}', '${deviceIP}', '${deviceType}', '${actionType}', '${appVersion}', '${deviceID}', '${timeStamp}', '${adminID}', '${Enums.enmUserTypes.admin}', '${timeStamp}')`;
        MySQLConnection.ExecuteInsertQuery(SQLQuery).then(response => { resolve(response) }).catch(error => { reject(error) });
    })
};