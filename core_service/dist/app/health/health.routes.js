// note: scale it more to make this as router file and controller file
import { Router } from "express";
import { pingDB } from "../../common/knex/knex.js";
export const healthRouter = Router();
healthRouter.get("/", async (_req, res) => {
    try {
        await pingDB();
        res.status(200).send("OK");
    }
    catch (error) {
        res.status(500).send({
            message: "db down",
        });
    }
});
//# sourceMappingURL=health.routes.js.map