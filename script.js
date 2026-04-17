let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let view = "all";
let searchText = "";

// ================= TOAST =================
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

// ================= ADD TASK =================
function addTask() {
  const titleEl = document.getElementById("title");
  const title = titleEl.value.trim();

  if (!title) {
    showToast("⚠️ Please enter task title");
    return;
  }

  const task = {
    id: Date.now(),
    title,
    desc: document.getElementById("desc").value,
    startDate: document.getElementById("startDate").value,
    endDate: document.getElementById("endDate").value,
    status: document.getElementById("status").value,
    priority: document.getElementById("priority").value
  };

  tasks.push(task);

  // Clear inputs
  titleEl.value = "";
  document.getElementById("desc").value = "";

  save();
  render();

  showToast("✅ Task added successfully!");
}

// ================= SAVE =================
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ================= SEARCH =================
function searchTask() {
  searchText = document.getElementById("search").value.toLowerCase();
  render();
}

// ================= FILTER =================
function setView(type) {
  view = type;
  render();
}

// ================= INLINE EDIT =================
function updateTask(id, newTitle) {
  if (!newTitle.trim()) {
    showToast("⚠️ Title cannot be empty");
    return;
  }

  tasks = tasks.map(t =>
    t.id === id ? { ...t, title: newTitle.trim() } : t
  );

  save();
  render();

  showToast("✏️ Task updated");
}

// ================= DELETE =================
function deleteTask(id) {
  const confirmDelete = confirm("Delete this task?");
  if (!confirmDelete) return;

  tasks = tasks.filter(t => t.id !== id);

  save();
  render();

  showToast("❌ Task deleted");
}

// ================= DARK MODE =================
function toggleDarkMode() {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("darkMode", isDark);
}

// ✅ Load saved dark mode
if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark");
}
//============ Edit task =============
function editTask(id) {
  const task = tasks.find(t => t.id === id);

  const newTitle = prompt("Enter new title:", task.title);

  if (!newTitle || !newTitle.trim()) {
    showToast("⚠️ Title required");
    return;
  }

  task.title = newTitle.trim();

  save();
  render();

  showToast("✏️ Task updated");
}

// ================= RENDER =================
function render() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let filtered = tasks;

  // 🔍 Search
  filtered = filtered.filter(t =>
    (t.title || "").toLowerCase().includes(searchText)
  );

  // 📂 Filter (Dashboard / Completed / Pending)
  if (view !== "all") {
    filtered = filtered.filter(t => t.status === view);
  }

  // 🧾 Show tasks
  filtered.forEach(t => {
    const li = document.createElement("li");

    li.innerHTML = `
      <div>
        <strong>${t.title || ""}</strong><br/>
        ${t.desc || ""}<br/>
        ${t.startDate || ""} → ${t.endDate || ""} | ${t.priority}
      </div>

      <div>
        <!-- ✏️ RENAME -->
        <button onclick="editTask(${t.id})">✏️</button>

        <!-- ❌ DELETE -->
        <button onclick="deleteTask(${t.id})">❌</button>
      </div>
    `;

    list.appendChild(li);
  });

  // 📊 Task Counter
  document.getElementById("taskCount").textContent =
    `Total: ${tasks.length} | Completed: ${
      tasks.filter(t => t.status === "completed").length
    }`;
}