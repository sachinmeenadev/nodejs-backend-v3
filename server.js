const process = require("process");
const { buildServer } = require("./bootstrap/app");
/**
 * App Configuration
 */
const package = require("./package");
const { Config } = require("./config/config");

async function listenAndServe() {
    try {
        /**
         * App Listen
         */
        const fastify = await buildServer();
        await fastify.ready();
        const address = await fastify.listen({ port: Config.server.port, host: Config.server.host });

        console.log(`${package.name} api running on : ${address}`);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

listenAndServe();
