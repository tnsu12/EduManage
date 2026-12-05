// Wraps an async function so any error is sent to our error handler
const handle = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const notFound = (res) =>
  res.status(404).json({ success: false, message: "Record not found" });

export const createCrudController = (Model, populateFields = []) => {
  // Replace stored IDs with the full records they point to
  const withRelations = (query) =>
    populateFields.reduce((q, field) => q.populate(field), query);

  return {
    create: handle(async (req, res) => {
      const document = await Model.create(req.body);
      res.status(201).json({ success: true, data: document });
    }),

    getAll: handle(async (req, res) => {
      const documents = await withRelations(Model.find().sort({ createdAt: -1 }));
      res.json({ success: true, count: documents.length, data: documents });
    }),

    getOne: handle(async (req, res) => {
      const document = await withRelations(Model.findById(req.params.id));
      if (!document) return notFound(res);
      res.json({ success: true, data: document });
    }),

    update: handle(async (req, res) => {
      const document = await Model.findById(req.params.id);
      if (!document) return notFound(res);

      document.set(req.body);
      await document.save(); // runs every validation rule
      res.json({ success: true, data: document });
    }),

    remove: handle(async (req, res) => {
      const document = await Model.findByIdAndDelete(req.params.id);
      if (!document) return notFound(res);
      res.json({ success: true, message: "Record deleted successfully" });
    }),
  };
};