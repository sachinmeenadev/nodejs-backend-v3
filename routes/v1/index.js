const RouteMiddleware = require("../../app/middleware/route.middleware");

const AuthRoutes = require("./auth/auth.route");
const MasterRoutes = require("./master/master.route");
const ProfileRoutes = require("./profile/profile.route");

exports.routes = async (fastify) => {
    fastify.decorateRequest("payload", null);
    fastify.addHook("preHandler", RouteMiddleware);

    AuthRoutes.forEach((route) => fastify.route(route));
    MasterRoutes.forEach((route) => fastify.route(route));
    ProfileRoutes.forEach((route) => fastify.route(route));
};
