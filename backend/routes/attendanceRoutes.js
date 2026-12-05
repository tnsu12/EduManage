import Attendance from "../models/Attendance.js";
import { createCrudController } from "../controllers/createCrudController.js";
import { createCrudRouter } from "./createCrudRouter.js";

export default createCrudRouter(
  createCrudController(Attendance, ["student", "class"])
);
