const express = require("express");
const router = express.Router();
const Task = require("../model/Task");
// GET /api/tasks -> lister toutes les tâches
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 }); // récupèretoutes les tâches, triées par date
    res.json(tasks); // renvoie JSON au client
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// POST /api/tasks -> créer une tâche
router.post("/", async (req, res) => {
  const { title } = req.body; // récupère title envoyé par le frontend
  const task = new Task({ title });
  try {
    const saved = await task.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Tâche non trouvée" });
    task.done = !task.done; // inverse l'état
    const updated = await task.save();
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
// DELETE /api/tasks/:id -> supprimer
router.delete("/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Supprimé" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;
