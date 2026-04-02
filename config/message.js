exports.Message = {
	"success": {
		"message": "success",
		"statusCode": 200,
		"messageStatus": true
	},
	"fieldError": {
		"message": "Nothing submitted in the form",
		"statusCode": 400,
		"messageStatus": false
	},
	"unAuthorize": {
		"message": {
			"adminIDReq": "Admin ID required to proceed further",
			"invalid": "Invalid authorization token",
			"invalidAccess": "Unauthorized access",
			"invalidRequest": "Invalid request domain",
			"invalidRole": "Invalid role of user",
			"tokenExpired": "Your session token had been expired",
			"tokenNotPresent": "Please pass the authorization token"
		},
		"statusCode": 403,
		"messageStatus": false
	},
	"login": {
		"error": {
			"message": {
				"mobileNumber": "Please enter a valid mobile number",
				"invalid": "Invalid email or password",
				"notVerified": "Your account has not verified yet. Please verify your account first",
				"inactive": "Your account has been deactivated. Please contact support at support@fixpapa.com",
				"deleted": "Your account has been deleted. Please contact support at support@fixpapa.com",
				"blocked": "Your account has been blocked. Please contact support at support@fixpapa.com",
				"notFound": "Either your email and password combination is not correct or you are not registered with us",
				"pending": "Your account is under approval. Please contact support at support@fixpapa.com",
				"adminNotFound": "Admin details are not found",
			},
			"statusCode": 401,
			"messageStatus": false
		},
		"success": {
			"message": "User successfully logged in",
			"statusCode": 200,
			"messageStatus": true
		}
	},
	"otp": {
		"error": {
			"message": {
				"mobileNumber": "Please enter a valid mobile number",
				"unableToVerify": "Please check the OTP. We were unable to verify your account.",
				"otp": "Please enter the OTP",
				"otpNotMatch": "The OTP is not valid. Please try again",
				"notVerified": "Your account has not verified yet. Please verify your account first",
				"pending": "Your account is under approval. Please contact support at support@fixpapa.com",
				"deleted": "Your account has been deleted. Please contact support at support@fixpapa.com",
				"blocked": "Your account has been blocked/deactivated. Please contact support at support@fixpapa.com",
				"notFound": "You are not registered with us"
			},
			"statusCode": 401,
			"messageStatus": false
		},
		"success": {
			"message": {
				"sent": "OTP successfully sent to the user",
				"verified": "OTP successfully verified"
			},
			"statusCode": 200,
			"messageStatus": true
		}
	},
	"email": {
		"error": {
			"message": {
				"mobileNumber": "Please enter a valid mobile number",
				"email": "Please enter the email",
				"emailNotMatch": "The email is not valid. Please try again",
				"notVerified": "Your account has not verified yet. Please verify your account first",
				"pending": "Your account has been hold temporarily. Please contact support at support@fixpapa.com",
				"deleted": "Your account has been deleted. Please contact support at support@fixpapa.com",
				"blocked": "Your account has been blocked/deactivated. Please contact support at support@fixpapa.com",
				"notFound": "You are not registered with us"
			},
			"statusCode": 401,
			"messageStatus": false
		},
		"success": {
			"message": {
				"sent": "Email successfully sent to the user",
				"verified": "Email successfully verified"
			},
			"statusCode": 200,
			"messageStatus": true
		}
	},
	"registration": {
		"error": {
			"message": {
				"emailExists": "This email is already used with other account. Please enter a different email address.",
				"mobileExists": "This mobile number is already used with other account. Please enter a different mobile number.",
				"notVerified": "Your account has not verified yet. Please verify your account first",
				"inactive": "Your account has been deactivated. Please contact support at support@fixpapa.com",
				"deleted": "Your account has been deleted. Please contact support at support@fixpapa.com",
				"blocked": "Your account has been blocked. Please contact support at support@fixpapa.com",
				"somethingWentWrong": "Oops!!Something went wrong. Please try again later",
				"notFound": "You are not registered with us",
			},
			"statusCode": 401,
			"messageStatus": false
		},
		"success": {
			"message": {
				"register": "Successfully registered",
				"sentOTP": "Successfully sent the OTP",
				"verifiedOTP": "Successfully verified the OTP",
			},
			"statusCode": 200,
			"messageStatus": true
		}
	},
	"logout": {
		"error": {
			"message": {
				"userID": "Please enter the user id",
				"deviceID": "Please enter the device id",
				"notFound": "You are not registered with us"
			},
			"statusCode": 401,
			"messageStatus": false
		},
		"success": {
			"message": "User successfully logged out",
			"statusCode": 200,
			"messageStatus": true
		}
	},
	"forgotPassword": {
		"error": {
			"message": {
				"email": "Please enter the email",
				"notFound": "You are not registered with us"
			},
			"statusCode": 401,
			"messageStatus": false
		},
		"success": {
			"message": "Please check your email address to continue, We have sent a reset password link over the email!",
			"statusCode": 200,
			"messageStatus": true
		}
	},
	"profile": {
		"error": {
			"message": {
				"emailUsed": "The entered email has already been used, Please select another one!",
				"somethingWrong": "something went wrong right now, Please try again after some time!",
			},
			"statusCode": 401,
			"messageStatus": false
		},
		"success": {
			"message": "Your profile has been updated successfully",
			"adminAvatar": "Avatar has been updated successfully",
			"profileDetails": "Find the admin profile details",
			"pickupAddressList": "Find the list of the shipping addresses",
			"updateAddress": "Address details have been updated successfully",
			"addAddress": "Your address has been added successfully",
			"statusCode": 200,
			"messageStatus": true
		}
	},
	"resetPassword": {
		"error": {
			"message": {
				"resetToke": "Please enter the reset token",
				"email": "Please enter the email",
				"notFound": "You are not registered with us"
			},
			"statusCode": 401,
			"messageStatus": false
		},
		"success": {
			"message": "Your password has been updated successfully",
			"statusCode": 200,
			"messageStatus": true
		}
	},
	"country": {
		"success": {
			"message": {
				"countryList": "Find the list of the countries",
				"stateList": "Find the list of the states",
				"cityList": "Find the list of the cities",
			},
			"statusCode": 200,
			"messageStatus": true
		},
		"error": {
			"message": {
				"countryIDReq": "Please select the country first",
				"stateIDReq": "Please select the state first",
				"notFound": "No record found"
			},
			"statusCode": 401,
			"messageStatus": false
		}
	},
	"language": {
		"success": {
			"message": {
				"languagesList": "Find the list of the Languages",
				"languagesLabels": "Find the list of the language labels",
				"languageTranslationLabels": "Language translation label details have been updated",
				"addLanguageTranslationLabel": "A new language translation label has been added successfully",
				"addLanguage": "The language details has been added successfully",
				"editLanguage": "The language details have been updated successfully",
				"updateLanguageStatus": "The language status have been updated successfully",
			},
			"statusCode": 200,
			"messageStatus": true
		},
		"error": {
			"message": {
				"languageTranslationIDReq": "language translations ID required",
				"languageIDReq": "Language ID required",
				"invalidStatus": "Please select a valid status",
				"sameLanguageName": "A language with the same name is already there",
				"somethingWentWrong": "Something went wrong right now, Please try again after some time!"
			},
			"statusCode": 401,
			"messageStatus": false
		}
	},
	"siteSetting": {
		"success": {
			"message": {
				"siteSettingsList": "Find the list of the siteSettings",
				"siteSettingsLabels": "Find the list of the siteSetting Labels",
				"siteSettingTranslationLabels": "siteSetting translation label details have been updated",
				"addSiteSettingTranslationLabel": "A new siteSetting translation label has been added successfully",
				"addSiteSetting": "The siteSetting details has been added successfully",
				"editSiteSetting": "The siteSetting details have been updated successfully",
				"updateSiteSettingStatus": "The siteSetting status have been updated successfully",
			},
			"statusCode": 200,
			"messageStatus": true
		},
		"error": {
			"message": {
				"siteSettingTranslationIDReq": "siteSetting translations ID required",
				"siteSettingIDReq": "siteSetting ID required",
				"invalidStatus": "Please select a valid status",
				"samesiteSettingName": "A siteSetting with the same name is already there",
				"somethingWentWrong": "Something went wrong right now, Please try again after some time!"
			},
			"statusCode": 401,
			"messageStatus": false
		}
	},
}
