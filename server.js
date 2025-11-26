const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const app = express();
// 1) Middlewares
app.use(cors()); // Autorise les requêtes depuis le navigateur (utile en devlocal)
app.use(express.json()); // Permet de lire le body JSON des requêtes POST/PUT
app.use(express.static(path.join(__dirname, "public"))); // Sert les fichiers statiques (index.html, app.js)
// 2) Connexion à MongoDB
const mongoURI =
    "mongodb+srv://abdellah:abdellah123@cluster0.gsn8e2v.mongodb.net/todolist_db";
mongoose.connect(mongoURI);
mongoose.connection.on("connected", () => console.log("Connecté à MongoDB"));
mongoose.connection.on("error", (err) => console.error("Erreur MongoDB:", err));
// 3) Routes API
const tasksRouter = require("./routes/tasks");
app.use("/api/tasks", tasksRouter);
// 4) Démarrage du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Serveur démarré sur http://localhost:${PORT}`)
);
