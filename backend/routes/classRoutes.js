import Class from "../models/Class.js";
import { createCrudController } from "../controllers/createCrudController.js";
import { createCrudRouter } from "./createCrudRouter.js";

export default createCrudRouter(createCrudController(Class, ["teacher"]));
