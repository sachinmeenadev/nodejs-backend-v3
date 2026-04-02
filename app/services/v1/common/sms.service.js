const { Config } = require('../../../../config/config');// get our config file
const https = require('https');

exports.userOTP = async ({ MOBILE_NUMBER, OTP }) => {
    return new Promise(function (resolve, reject) {

        let SMS = `Your OTP for login is ${OTP}. This OTP will expire in 10 minutes.`;

        const SMS_GATEWAY = `https://control.msg91.com/api/v5/otp/?authkey=${Config.smsGateway.msg_91_auth_key}&sender=${Config.smsGateway.msg_91_sender_id}&route=${Config.smsGateway.msg_91_route}&mobile=91${MOBILE_NUMBER}&message=${encodeURI(SMS)}&otp=${OTP}&template_id=${Config.smsGateway.msg_91_otp_template_id}&DLT_TE_ID=${Config.smsGateway.msg_91_dlt_otp_te_id}`

        https.get(SMS_GATEWAY, (res) => { resolve(res) }).on('error', (error) => {
            reject({ error: error })
        });

    })
};