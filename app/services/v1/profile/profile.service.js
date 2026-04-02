let AWS = require('aws-sdk');
const { Config } = require('../../../../config/config');
const s3 = new AWS.S3({
    accessKeyId: Config.s3.access_key_id,
    secretAccessKey: Config.s3.secret_access_key,
    region: Config.s3.region,
})
const MySQLConnection = require('../../../../database/mysql.connection');
const Utils = require('../../../../lib/util');
const Dates = require('../../../../lib/date');
const Enums = require('../../../../lib/enums');
const { Message } = require('../../../../config/message');
const Validation = require('../../../../lib/validation');

// update admin profile - Email will be unique
exports.updateProfile = ({ adminID, fullName, mobile, email, dob, gender }) => {
    return new Promise(function (resolve, reject) {

        if (Validation.isTextFieldNotEmpty(fullName)) {
            fullName = Utils.mysqlRealEscapeString(fullName);
        }
        if (Validation.isTextFieldNotEmpty(mobile)) {
            mobile = Utils.mysqlRealEscapeString(mobile);
        }
        if (Validation.isTextFieldNotEmpty(email)) {
            email = Utils.mysqlRealEscapeString(email);
        }
        let timeStamp = Dates.getUTCTimestamp();
        // check email address for unique
        let adminAdminSQLQuery = `SELECT COUNT(*) AS rowCount FROM admins WHERE email = '${email}' AND id != '${adminID}'`;
        //Execute query
        MySQLConnection.ExecuteSelectQuery(adminAdminSQLQuery).then(async response => {
            if (response.length > 0) {

                if (response[0]['rowCount'] == 0) {
                    // update profile details
                    let SQLQuery = `UPDATE admins SET full_name = '${fullName}', email = '${email}', mobile = '${mobile}', gender = '${gender}', dob = '${dob}', updated_at = '${timeStamp}', updated_by = '${adminID}', updated_by_user_type = '${Enums.enmUserTypes.admin}' WHERE id = '${adminID}'`;
                    MySQLConnection.ExecuteUpdateQuery(SQLQuery).then(async response => {
                        resolve([]);
                    }).catch(error => { reject(error); });
                } else {
                    reject({
                        success: false,
                        statusCode: Message.profile.error.statusCode,
                        message: Message.profile.error.message.emailUsed,
                        data: null
                    });
                }
            } else {
                reject({
                    success: false,
                    statusCode: Message.profile.error.statusCode,
                    message: Message.profile.error.message.somethingWrong,
                    data: null
                });
            }
        }).catch(error => { reject(error); });
    })
}

// Update admin avatar
exports.updateAdminAvatar = ({ adminID, adminAvatar }) => {
    return new Promise(function (resolve, reject) {

        let adminOldAvatarDataSQLQry = `SELECT id, avatar FROM admins WHERE id = '${adminID}'`;
        MySQLConnection.ExecuteSelectQuery(adminOldAvatarDataSQLQry).then(async adminOldAvatarRes => {

            const timeStamp = Dates.getUTCTimestamp();
            let finalResponse = {};
            finalResponse['updateStatus'] = "Not updated";
            finalResponse['avatarName'] = "";
            finalResponse['avatarPath'] = "";
            if (adminOldAvatarRes.length > 0) {
                let oldAvatar = adminOldAvatarRes[0]['avatar'];
                if (Validation.isTextFieldNotEmpty(oldAvatar) && oldAvatar != "defaultAvatar.jpg") {

                    s3.deleteObject({ Bucket: Config.s3.bucket_name, Key: Config.s3Folders.adminAvatar + oldAvatar }, (deleteOldAvatarError, deleteOldAvatarRes) => {

                        if (deleteOldAvatarError) {
                            reject({
                                success: false,
                                statusCode: Message.brands.error.statusCode,
                                message: Message.brands.error.message.somethingWentWrong,
                                data: null
                            });
                        }
                    })
                }
            }

            // upload admin avatar to the S3 bucket
            const newFileName = `${timeStamp}.${adminAvatar.originalname}`;
            const uploadParams = {
                Bucket: Config.s3.bucket_name,
                Body: adminAvatar.buffer,
                Key: Config.s3Folders.adminAvatar + newFileName,
            };
            await s3.upload(uploadParams).promise().then(async uResponse => {

                let updateBrandDataSQLQry = `UPDATE admins SET avatar = '${newFileName}', updated_at = '${timeStamp}', updated_by = '${adminID}', updated_by_user_type = '${Enums.enmUserTypes.admin}' WHERE id = ${adminID}`;
                await MySQLConnection.ExecuteUpdateQuery(updateBrandDataSQLQry).then(async response => {
                    if (response.length > 0) {

                        let data = response[1];
                        finalResponse['updateStatus'] = (data == 0 ? "Not updated" : "Avatar has been updated successfully");
                        finalResponse['avatarName'] = newFileName;
                        finalResponse['avatarPath'] = uResponse['Location'];
                        resolve(finalResponse);
                    }
                }).catch(error => { reject(error) });
            });
            resolve(finalResponse);
        })
    });
};

// update admin password
exports.updatePassword = ({ adminID, password }) => {
    return new Promise(function (resolve, reject) {

        let timeStamp = Dates.getUTCTimestamp();
        let securePassword = Utils.encryptPassword(password);
        let adminChainSQLQuery = `UPDATE admins SET password = '${securePassword}', updated_at = '${timeStamp}', updated_by = ${adminID}, updated_by_user_type = '${Enums.enmUserTypes.admin}' WHERE id = ${adminID}`;
        MySQLConnection.ExecuteUpdateQuery(adminChainSQLQuery).then(updateRes => {
            resolve([])
        }).catch(error => { reject(error); });
    })
}

// Get the admin profile details
exports.profileDetails = ({ adminID = 0 }) => {
    return new Promise(function (resolve, reject) {

        let adminAdminSQLQuery = `SELECT id, unique_code, full_name, mobile, email, dob, gender, avatar, admin_role, sub_admin_role, access_area, status FROM admins WHERE id = '${adminID}'`;
        //Execute query
        MySQLConnection.ExecuteSelectQuery(adminAdminSQLQuery).then(async response => {

            if (response.length > 0) {
                let adminInfo = {};
                adminInfo['adminID'] = response[0].id;
                adminInfo['adminUniqueCode'] = response[0].unique_code;
                adminInfo['adminFullName'] = response[0]?.full_name || "";
                adminInfo['adminEmail'] = response[0]?.email || "";
                adminInfo['adminMobileNumber'] = response[0]?.mobile || "";
                adminInfo['adminDob'] = response[0]?.dob || "";
                adminInfo['adminGender'] = response[0]?.gender || "";
                adminInfo['adminRole'] = response[0]?.admin_role || "";
                adminInfo['subAdminRole'] = response[0]?.sub_admin_role || "";
                adminInfo['status'] = response[0]?.status || "";
                adminInfo['avatar'] = response[0]?.avatar || "";
                adminInfo['accessArea'] = response[0]?.access_area || "";
                resolve(adminInfo);
            } else {
                reject({
                    success: false,
                    statusCode: Message.login.error.statusCode,
                    message: Message.login.error.message.adminNotFound,
                    data: null
                });
            }
        }).catch(error => { reject(error); });
    })
}