import Student from "../models/Student.js";
import { createCrudController } from "../controllers/createCrudController.js";
import { createCrudRouter } from "./createCrudRouter.js";

export default createCrudRouter(createCrudController(Student, ["class"]));