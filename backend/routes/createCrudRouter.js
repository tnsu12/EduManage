import express from "express";

export const createCrudRouter = (controller) => {
  const router = express.Router();

  router.route("/").get(controller.getAll).post(controller.create);

  router
    .route("/:id")
    .get(controller.getOne)
    .put(controller.update)
    .delete(controller.remove);

  return router;
};