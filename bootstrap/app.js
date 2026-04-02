const Fastify = require("fastify");
const helmet = require("@fastify/helmet");
const cors = require("@fastify/cors");
const POV = require("@fastify/view");
const ejs = require("ejs");
const fastifyPrintRoutes = import('fastify-print-routes')
const fs = require('fs')
const path = require('path')
const multer = require('fastify-multer')

const { routes } = require("../routes/v1");

const { errorHandler } = require("../app/middleware/error-handler.middleware");

exports.buildServer = async function server() {

    const fastify = Fastify({
        bodyLimit: 314572800,
        maxParamLength: 1000,
        http2: true,
        https: {
            allowHTTP1: true,
            key: fs.readFileSync(path.join(__dirname, '..', 'ssl', 'cert.ppk')),
            cert: fs.readFileSync(path.join(__dirname, '..', 'ssl', 'cert.pem'))
        }
    });

    await fastify.register(require('@fastify/rate-limit'), {
        max: 420,
        timeWindow: '1 minute'
    })

    fastify.register(POV, { engine: { ejs } });
    fastify.register(helmet);
    fastify.register(cors, {
        origin: "*",
        methods: ["GET", "POST"]
    });
    fastify.register(fastifyPrintRoutes);
    fastify.register(multer.contentParser);

    /**
     * Welcome route
     */
    fastify.get("/v1", (req, reply) => {
        reply.view('views/index.ejs');
    });
    fastify.get("/v1/", (req, reply) => {
        reply.view('views/index.ejs');
    });
    fastify.get('/v1/health', async (request, reply) => {
        return { status: 'ok' }
    })

    /**
     * App Routing Handler
     */
    fastify.register(routes, { prefix: "v1/" });

    /**
     * App Error Handling
     */
    fastify.setErrorHandler(errorHandler);

    return fastify;
};
