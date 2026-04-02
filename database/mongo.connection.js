const mongoose = require('mongoose');

const logger = require("../helpers/logger").default;
const { Config } = require('../config/config');

const moduleName = "MongoDB Connection"

const CONNECTION_URL = `mongodb://${encodeURIComponent(Config.mongodb.username)}:${encodeURIComponent(Config.mongodb.password)}@${Config.mongodb.host}:${Config.mongodb.port}/${Config.mongodb.database}`;

exports.connectToDb = async () => {
    mongoose.connect(CONNECTION_URL, {
        autoIndex: true,
        useNewUrlParser: true,
        useUnifiedTopology: true,
        keepAlive: true,
    }, error => {
        if (error)
            logger.error(moduleName, "Mongo DB Connection Error", error);
    });

    mongoose.connection.on('connecting', () => {
        console.log('MongoDB connecting')
    });
    mongoose.connection.on('connected', () => {
        console.log('MongoDB connected');
    });
    mongoose.connection.on('disconnecting', () => {
        console.log('MongoDB disconnecting');
    });
    mongoose.connection.on('disconnected', () => {
        console.log('MongoDB disconnected');
    });
}
