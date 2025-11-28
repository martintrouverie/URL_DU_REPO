let students = [];

fetch("./data.json")
  .then(response => response.json())
  .then(data => {
    students = data.students;
    displayStudents(students);
  })
  .catch(error => console.error("Error loading JSON:", error));

function displayStudents(list) {
  const ul = document.getElementById("students");
  ul.innerHTML = ""; 

  list.forEach(s => {
    const li = document.createElement("li");
    li.textContent = `${s.name} - Score: ${s.score} - Classe: ${s.class || "Non définie"}`;
    ul.appendChild(li);
  });
}

document.getElementById("search").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  const filtered = students.filter(s => s.name.toLowerCase().includes(q));
  displayStudents(filtered);
});

document.getElementById("sortAsc").addEventListener("click", () => {
  const sorted = [...students].sort((a, b) => a.score - b.score);
  displayStudents(sorted);
});

document.getElementById("sortDesc").addEventListener("click", () => {
  const sorted = [...students].sort((a, b) => b.score - a.score);
  displayStudents(sorted);
});

document.getElementById("addBtn").addEventListener("click", () => {
  const name = document.getElementById("newName").value.trim();
  const score = parseInt(document.getElementById("newScore").value);
  const className = document.getElementById("newClass").value.trim();

  if (!name || isNaN(score)) {
    alert("Veuillez entrer un nom et un score valide.");
    return;
  }

  const newStudent = {
    id: students.length + 1,
    name,
    score,
    class: className || "Non définie"
  };

  students.push(newStudent);
  displayStudents(students);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    document.getElementById("addBtn").click();
  }
});

