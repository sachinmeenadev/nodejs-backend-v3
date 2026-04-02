const nodemailer = require("nodemailer");
let aws = require("@aws-sdk/client-ses");
let { defaultProvider } = require("@aws-sdk/credential-provider-node");
const { Config } = require('../../../../config/config'); // get config file
const MySQLConnection = require('../../../../database/mysql.connection');
const ses = new aws.SES({
    apiVersion: "latest",
    region: Config.ses.region,
    credentials: {
        accessKeyId: Config.ses.access_key_id,
        secretAccessKey: Config.ses.secret_access_key,
    },
    defaultProvider,
});

const transporter = nodemailer.createTransport({
    SES: { ses, aws },
});

exports.resetPasswordLink = async ({ ADMIN_EMAIL_ADDRESS, ADMIN_NAME, RESET_TOKEN }) => {
    return new Promise(function (resolve, reject) {

        MySQLConnection.ExecuteSelectQuery('SELECT id, setting_title_key, data_value FROM site_settings WHERE setting_title_key = "support_email" OR setting_title_key = "company_address" OR setting_title_key = "company_legal_name"').then(async settingResponse => {

            await MySQLConnection.ExecuteSelectQuery(`SELECT id, subject, content FROM email_templates WHERE slug='admin_reset_password' AND is_deleted = 0`).then(async emailTempRes => {
                if (emailTempRes.length > 0) {

                    let HTML = emailTempRes[0]?.content;
                    HTML = HTML.replaceAll("{{ADMIN_NAME}}", ADMIN_NAME)
                    HTML = HTML.replaceAll("{{RESET_LINK}}", `${Config.server.webPortal}/reset-password?token=${RESET_TOKEN}&e=${ADMIN_EMAIL_ADDRESS}`)
                    HTML = HTML.replaceAll("{{SUPPORT_EMAIL}}", settingResponse.filter(item => { return item.setting_title_key == 'support_email' })[0]?.data_value)
                    HTML = HTML.replaceAll("{{COMPANY_LEGAL_NAME}}", settingResponse.filter(item => { return item.setting_title_key == 'company_legal_name' })[0]?.data_value)
                    HTML = HTML.replaceAll("{{COMPANY_ADDRESS}}", settingResponse.filter(item => { return item.setting_title_key == 'company_address' })[0]?.data_value)

                    await transporter.sendMail({
                        from: Config.mail_server.from,
                        to: ADMIN_EMAIL_ADDRESS,
                        subject: emailTempRes[0].subject,
                        html: HTML
                    });
                    resolve("Email sent");
                } else {
                    resolve("Unable to send email");
                }
            }).catch(error => { reject(error); });
        }).catch(error => { reject(error); });
    })
};

exports.resetPasswordCompleted = async ({ ADMIN_EMAIL_ADDRESS, ADMIN_NAME }) => {
    return new Promise(function (resolve, reject) {

        MySQLConnection.ExecuteSelectQuery('SELECT id, setting_title_key, data_value FROM site_settings WHERE setting_title_key = "support_email" OR setting_title_key = "company_address" OR setting_title_key = "company_legal_name"').then(async settingResponse => {

            await MySQLConnection.ExecuteSelectQuery(`SELECT id, subject, content FROM email_templates WHERE slug='admin_reset_password_completed' AND is_deleted = 0`).then(async response => {

                if (response != null && response.length > 0) {

                    let HTML = response[0]?.content;
                    HTML = HTML.replaceAll("{{ADMIN_NAME}}", ADMIN_NAME)
                    HTML = HTML.replaceAll("{{SUPPORT_EMAIL}}", settingResponse.filter(item => { return item.setting_title_key == 'support_email' })[0]?.data_value)
                    HTML = HTML.replaceAll("{{COMPANY_LEGAL_NAME}}", settingResponse.filter(item => { return item.setting_title_key == 'company_legal_name' })[0]?.data_value)
                    HTML = HTML.replaceAll("{{COMPANY_ADDRESS}}", settingResponse.filter(item => { return item.setting_title_key == 'company_address' })[0]?.data_value)

                    await transporter.sendMail({
                        from: Config.mail_server.from,
                        to: ADMIN_EMAIL_ADDRESS,
                        subject: response[0].subject,
                        html: HTML
                    });
                    resolve("Email sent");
                } else {
                    resolve("Unable to send email");
                }
            }).catch(error => { reject(error); });
        }).catch(error => { reject(error); });
    })
};