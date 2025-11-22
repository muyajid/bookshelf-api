const Hapi = require("@hapi/hapi");
const routes = require("./router.js");

const init = async () => {
    const server = Hapi.server({
        host: 'localhost',
        port: 9000
    });

    server.route(routes);
    
    await server.start();
    console.log(`Server running on : ${server.info.uri}`);
};
init();
