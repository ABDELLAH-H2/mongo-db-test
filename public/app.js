const apiUrl = "/api/tasks"; // chemin vers notre API backend
// Sélecteurs DOM
const tasksList = document.getElementById("tasks");
const taskForm = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
// 1) Fonction pour récupérer et afficher les tâches
async function loadTasks() {
  const res = await fetch(apiUrl);
  const tasks = await res.json();
  tasksList.innerHTML = ""; // vide la liste avant affichage
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = task.title + (task.done ? " ✅" : "");
    // clic pour toggle done
    li.addEventListener("click", async () => {
      await fetch(`${apiUrl}/${task._id}`, { method: "PUT" });
      loadTasks();
    });
    // bouton supprimer
    const del = document.createElement("button");
    del.textContent = "Supprimer";
    del.addEventListener("click", async (e) => {
      e.stopPropagation(); // empêche le toggle du parent
      await fetch(`${apiUrl}/${task._id}`, { method: "DELETE" });
      loadTasks();
    });
    li.appendChild(del);
    tasksList.appendChild(li);
  });
}
// 2) Création d'une tâche via le formulaire
taskForm.addEventListener("submit", async (e) => {
  e.preventDefault(); // empêche le rechargement de la page
  const title = titleInput.value.trim();
  if (!title) return;
  await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  titleInput.value = "";
  loadTasks();
});
// Chargement initial
loadTasks();
