
const Sequelize = require('sequelize');
const { Config } = require('../config/config');
const logger = require("../helpers/logger");
const Dates = require('../lib/date');
const moduleName = "MySQL Connection"

const SequelizeDB = new Sequelize(Config.mysql.database, Config.mysql.username, Config.mysql.password, {
    host: Config.mysql.host,
    dialect: Config.mysql.dialect
});

// Extract table name from SQL query (case-insensitive)
function extractTableName(sql) {
    const match = sql.match(/(?:insert into|update|delete from)\s+[`"]?(\w+)[`"]?/i);
    return match ? match[1] : "UNKNOWN";
}

// Utility function to log write queries (INSERT, UPDATE, DELETE)
async function LogDBAction(actionType, sql, params = null) {
    const tableName = extractTableName(sql);
    const portal = Config.server.name;
    const timeStamp = Dates.getUTCTimestamp();

    const queryLogSQL = ` INSERT INTO system_query_logs 
      (action_type, table_name, executed_query, params, portal, created_at) VALUES 
      (?, ?, ?, ?, ?, ?)`;

    const logParams = [actionType, tableName, sql, params ? JSON.stringify(params) : null, portal, timeStamp];

    try {
        await SequelizeDB.query(queryLogSQL, {
            replacements: logParams,
            type: Sequelize.QueryTypes.INSERT
        });
    } catch (error) {
        logger.error(moduleName, "LogDBAction", error);
    }
}

//Execute query
async function ExecuteSelectQuery(sql) {
    return new Promise(function (resolve, reject) {
        SequelizeDB.query(sql, { type: SequelizeDB.QueryTypes.SELECT })
            .then(data => {
                resolve(data);
            }).catch(error => {
                logger.error(moduleName, "ExecuteSelectQuery", error);
                reject(error);
            });
    })
}

//Execute query
async function ExecuteMultipleSelectQuery(sql) {
    return new Promise(function (resolve, reject) {
        SequelizeDB.query(sql, { type: SequelizeDB.QueryTypes.RAW })
            .then(data => {
                resolve(data);
            }).catch(error => {
                logger.error(moduleName, "ExecuteMultipleSelectQuery", error);
                reject(error);
            });
    })
}

//Execute query - insert new records
async function ExecuteInsertQuery(sql, params = []) {
    return new Promise(async function (resolve, reject) {
        const options = { type: Sequelize.QueryTypes.INSERT };
        if (params.length > 0) options.replacements = params;

        try {
            const data = await SequelizeDB.query(sql, options);
            await LogDBAction('INSERT', sql, params.length > 0 ? params : null);
            resolve(data);
        } catch (error) {
            logger.error(moduleName, "ExecuteInsertQuery", error);
            reject(error);
        }
    })
}

//Execute query - insert multiple records
async function ExecuteMultipleInsertQuery(query, values) {
    return new Promise(async function (resolve, reject) {

        try {
            const data = await SequelizeDB.query(query, {
                replacements: values,
                type: Sequelize.QueryTypes.INSERT
            });
            await LogDBAction('INSERT', query, values);
            resolve(data);
        } catch (error) {
            logger.error(moduleName, "ExecuteMultipleInsertQuery", error);
            reject(error);
        }
    })
}

//Execute query - update records
async function ExecuteUpdateQuery(sql, params = []) {
    return new Promise(async function (resolve, reject) {
        const options = { type: Sequelize.QueryTypes.UPDATE };
        if (params.length > 0) options.replacements = params;

        try {
            const data = await SequelizeDB.query(sql, options);
            await LogDBAction('UPDATE', sql, params.length > 0 ? params : null);
            resolve(data);
        } catch (error) {
            logger.error(moduleName, "ExecuteUpdateQuery", error);
            reject(error);
        }
    })
}

//Execute query - update records
async function ExecuteDeleteQuery(sql) {
    return new Promise(async function (resolve, reject) {
        try {
            const data = await SequelizeDB.query(sql, { type: Sequelize.QueryTypes.DELETE });
            await LogDBAction('DELETE', sql, null);
            resolve(data);
        } catch (error) {
            logger.error(moduleName, "ExecuteDeleteQuery", error);
            reject(error);
        }
    })
}

module.exports = {
    SequelizeDB,
    ExecuteSelectQuery,
    ExecuteMultipleSelectQuery,
    ExecuteInsertQuery,
    ExecuteMultipleInsertQuery,
    ExecuteUpdateQuery,
    ExecuteDeleteQuery
};