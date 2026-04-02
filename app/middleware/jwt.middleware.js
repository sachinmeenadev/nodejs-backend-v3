const jwt = require("jsonwebtoken"); // used to create, sign, and verify tokens
const { Config } = require("../../config/config"); // get our config file

// Verify jwt token
exports.verifyToken = (token) => {

	if (!token) return false;
	// verifies secret and checks exp
	try {
		return jwt.verify(token, Config.jwt.publicKey, (err, decoded) => {
			if (decoded) {
				return decoded
			} else if (err.name === 'TokenExpiredError') {
				return jwt.verify(token, Config.jwt.publicKey, { ignoreExpiration: true });
			} else {
				return err
			}
		});
	} catch (error) {
		return error;
	}
}

// generate jwt token
exports.generateToken = (data) => {
	const signOptions = {
		issuer: Config.jwt.issuer,
		subject: Config.jwt.subject,
		audience: Config.jwt.audience,
		expiresIn: Config.jwt.expiresIn,
	};

	return jwt.sign(data, Config.jwt.publicKey, signOptions);
}