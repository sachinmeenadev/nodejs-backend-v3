const MySQLConnection = require('../../../../database/mysql.connection');
const Validation = require('../../../../lib/validation');
const Utils = require('../../../../lib/util');
const Enums = require('../../../../lib/enums');
const Dates = require('../../../../lib/date');
const { Message } = require('../../../../config/message');
const LogService = require('./log.service');

exports.login = ({ email, password, deviceType, deviceIP, appVersion, deviceID, deviceToken }) => {

    return new Promise(function (resolve, reject) {

        if (Validation.isTextFieldNotEmpty(email)) {
            email = Utils.mysqlRealEscapeString(email);
        }
        let securePassword = Utils.encryptPassword(password);
        let adminAdminSQLQuery = `SELECT id, unique_code, full_name, mobile, email, dob, gender, avatar, admin_role, sub_admin_role, status FROM admins WHERE email='${email}' AND password='${securePassword}' ORDER BY id DESC LIMIT 1`;
        //Execute query
        MySQLConnection.ExecuteSelectQuery(adminAdminSQLQuery).then(async response => {

            if (response.length > 0) {

                //save login history
                LogService.createAccessLog({ adminID: response[0].id, deviceIP: deviceIP, deviceType: deviceType, actionType: `${Enums.enmAccessActionType.login}`, appVersion: appVersion, deviceID: deviceID });
                //save device details
                LogService.createDevice({ adminID: response[0].id, deviceType: deviceType, deviceToken: deviceToken, deviceID: deviceID, deviceIP: deviceIP, appVersion: appVersion });
                // send final response
                let adminInfo = {};
                adminInfo['adminID'] = response[0].id;
                adminInfo['adminUniqueCode'] = response[0].unique_code;
                adminInfo['adminFullName'] = response[0]?.full_name || "";
                adminInfo['adminEmail'] = response[0]?.email || "";
                adminInfo['adminMobileNumber'] = response[0]?.mobile || "";
                adminInfo['adminRole'] = response[0]?.admin_role || "";
                adminInfo['subAdminRole'] = response[0]?.sub_admin_role || "";
                adminInfo['accessArea'] = response[0]?.access_area || "";
                adminInfo['status'] = response[0]?.status || "";
                adminInfo['avatar'] = response[0]?.avatar || "";
                resolve(adminInfo);
            } else {
                reject({
                    success: false,
                    statusCode: Message.login.error.statusCode,
                    message: Message.login.error.message.notFound,
                    data: null
                });
            }
        }).catch(error => { reject(error); });
    })
}

exports.forgotPassword = ({ email }) => {
    return new Promise(function (resolve, reject) {

        if (Validation.isTextFieldNotEmpty(email)) {
            email = Utils.mysqlRealEscapeString(email);
        }
        let timeStamp = Dates.getUTCTimestamp();
        let resetToken = Utils.encryptPassword(new Date());
        let forgotPasswordSQLQuery = `SELECT id, full_name FROM admins WHERE email = '${email}' ORDER BY id DESC LIMIT 1`;
        MySQLConnection.ExecuteSelectQuery(forgotPasswordSQLQuery).then(response => {
            if (response.length > 0) {

                let adminData = JSON.parse(JSON.stringify(response[0]));
                let adminChainSQLQuery = `UPDATE admins SET reset_token = '${resetToken}', updated_at = '${timeStamp}', updated_by = ${adminData.id}, updated_by_user_type = '${Enums.enmUserTypes.admin}' WHERE id = ${adminData.id}`;
                MySQLConnection.ExecuteUpdateQuery(adminChainSQLQuery).then(response => {

                    let responseData = {};
                    responseData['resetToken'] = resetToken;
                    responseData['adminFullName'] = adminData.full_name;
                    responseData['email'] = email;
                    resolve(responseData);
                }).catch(error => { reject(error); });
            } else {
                reject({
                    success: false,
                    statusCode: Message.forgotPassword.error.statusCode,
                    message: Message.forgotPassword.error.message.notFound,
                    data: null
                });
            }
        }).catch(error => { reject(error); });
    })
}

exports.resetPassword = ({ email, resetToken, password }) => {
    return new Promise(function (resolve, reject) {

        if (Validation.isTextFieldNotEmpty(email)) {
            email = Utils.mysqlRealEscapeString(email);
        }
        let timeStamp = Dates.getUTCTimestamp();
        let securePassword = Utils.encryptPassword(password);
        let resetPasswordSQLQuery = `SELECT id, full_name FROM admins WHERE email = '${email}' AND reset_token = '${resetToken}' ORDER BY id DESC LIMIT 1`;
        //Execute query
        MySQLConnection.ExecuteSelectQuery(resetPasswordSQLQuery).then(response => {
            if (response.length > 0) {

                let adminData = JSON.parse(JSON.stringify(response[0]));
                let adminChainSQLQuery = `UPDATE admins SET password = '${securePassword}', reset_token = '', updated_at = '${timeStamp}', updated_by = ${adminData.id}, updated_by_user_type = '${Enums.enmUserTypes.admin}' WHERE id = ${adminData.id}`;
                MySQLConnection.ExecuteUpdateQuery(adminChainSQLQuery).then(updateRes => {

                    let info = {};
                    info['adminFullName'] = adminData.full_name;
                    info['email'] = email;
                    resolve(info)
                }).catch(error => { reject(error); });
            } else {
                reject({
                    success: false,
                    statusCode: Message.forgotPassword.error.statusCode,
                    message: Message.forgotPassword.error.message.notFound,
                    data: null
                });
            }
        }).catch(error => { reject(error); });
    })
}

exports.logout = ({ adminID, deviceType, deviceIP, appVersion, deviceID }) => {
    return new Promise(function (resolve, reject) {

        let SQLQuery = `DELETE FROM admin_devices WHERE admin_id = '${adminID}' AND device_id = '${deviceID}'`;
        MySQLConnection.ExecuteDeleteQuery(SQLQuery).then(data => {

            //save logout history
            LogService.createAccessLog({ adminID: adminID, deviceIP: deviceIP, deviceType: deviceType, actionType: `${Enums.enmAccessActionType.logout}`, appVersion: appVersion, deviceID: deviceID });
            resolve([]);
        }).catch(error => { reject(error); });
    })
}

exports.refreshDeviceToken = ({ adminID, deviceToken, deviceID }) => {
    return new Promise(function (resolve, reject) {

        let timeStamp = Dates.getUTCTimestamp();
        let SQLQuery = `UPDATE admin_devices SET device_token = '${deviceToken}', updated_at = '${timeStamp}', updated_by = '${adminID}', updated_by_user_type = '${Enums.enmUserTypes.admin}' WHERE admin_id = '${adminID}' AND device_id = '${deviceID}'`;
        //Execute query
        MySQLConnection.ExecuteUpdateQuery(SQLQuery).then(response => {
            resolve([]);
        }).catch(error => { reject(error); });
    })
}