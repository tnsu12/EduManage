import Result from "../models/Result.js";
import { createCrudController } from "../controllers/createCrudController.js";
import { createCrudRouter } from "./createCrudRouter.js";

export default createCrudRouter(
  createCrudController(Result, ["student", "class"])
);