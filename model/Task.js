const mongoose = require("mongoose");
const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true }, // Titre de la tâche (obligatoire)
  done: { type: Boolean, default: false }, // Statut (fait ou non)
  createdAt: { type: Date, default: Date.now }, // Date de création
});
module.exports = mongoose.model("Task", TaskSchema);
