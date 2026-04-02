exports.Config = {
	"server": {
		"host": "0.0.0.0",
		"port": 3000,
		"name": "backend-api",
		"webPortal": "https://yourdomain.com",
		"secretKey": "Secret key for API access - Edit before use | Use same in frontend app for API access",
		"salt": "Salt for API access - Edit before use | Use same in frontend app for API access",
		"mode": "development",
	},
	"jwt": {
		"publicKey": "Public Key - Edit before use",
		"issuer": "Issuer - Edit before user",
		"subject": "Subject - Edit before user",
		"audience": "Audience - Edit before user",
		"expiresIn": "3d"
	},
	"mongodb": {
		"host": "",
		"port": "",
		"username": "",
		"password": "",
		"database": ""
	},
	"mysql": {
		"database": "",
		"username": "",
		"password": "",
		"host": "",
		"dialect": ""
	},
	"encrypt": {
		"salt": "Salt for password encryption - Edit before use",
		"algorithm": "sha1",
		"digest": "hex",
		"publicKey": "",
		"privateKey": ""
	},
	"fcm": {
		"apiKey": "",
		"authDomain": "",
		"projectId": "",
		"storageBucket": "",
		"messagingSenderId": "",
		"appId": "",
		"measurementId": "",
		"vapidKey": "",
		"serverKey": ""
	},
	"ses": {
		"region": "",
		"server": "",
		"iam": "",
		"username": "",
		"password": "",
		"access_key_id": "",
		"secret_access_key": ""
	},
	"fileBucketPath": "",
	"pagination": {
		"defaultLimit": 20
	},
	"s3": {
		"region": "",
		"bucket_name": "",
		"access_key_id": "",
		"secret_access_key": ""
	},
	"s3Folders": {
		"temp": "temp/",
		"customerAvatar": "customer_avatar/"
	},
	"mail_server": {
		"host": "",
		"port": "",
		"sender_mail": "",
		"username": "",
		"password": "",
		"from": ""
	},
	"google": {
		"map_api_key": ""
	},
	"smsGateway": {
		"msg_91_auth_key": "",
		"msg_91_sender_id": "",
		"msg_91_route": 4,
		"msg_91_otp_template_id": "",
		"msg_91_dlt_otp_te_id": "",
		"msg_91_order_confirm_template_id": "",
		"msg_91_dlt_order_confirm_te_id": "",
		"accessToken": "",
		"instanceID": ""
	},
}
