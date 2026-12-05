import Teacher from "../models/Teacher.js";
import { createCrudController } from "../controllers/createCrudController.js";
import { createCrudRouter } from "./createCrudRouter.js";

export default createCrudRouter(createCrudController(Teacher));
