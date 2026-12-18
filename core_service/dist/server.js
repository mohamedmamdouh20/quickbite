import http from "http";
import { createApp } from "./app.js";
import { env } from "./common/config/env.js";
import { db } from "./common/knex/knex.js";
import { logger } from "./common/logger/logger.js";
const app = createApp();
const server = http.createServer(app);
server.listen(env.port, () => {
    logger.info(`Server listening on ${env.port}`);
});
// close all the connections with the db and will be used when shutdown
async function onShutDown() {
    server.close(async () => {
        await db.destroy();
        console.log("shutdown");
        process.exit(0);
    });
}
process.on("SIGINT", onShutDown); // when pressing on ctrl+c in the terminal and terminate the server
process.on("SIGTERM", onShutDown); // to allow kubernetes or docker to terminate the server on a crash
//# sourceMappingURL=server.js.map