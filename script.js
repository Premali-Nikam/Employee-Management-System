let employees = JSON.parse(localStorage.getItem("employees")) || [];
let nextId = employees.length ? Math.max(...employees.map(e => e.id)) + 1 : 1;

function saveEmployees() {
  localStorage.setItem("employees", JSON.stringify(employees));
  if (document.getElementById("employeeTable")) renderTable();
}

function renderTable() {
  const tbody = document.querySelector("#employeeTable tbody");
  tbody.innerHTML = "";
  employees.forEach(emp => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${emp.id}</td>
      <td>${emp.name}</td>
      <td>${emp.email}</td>
      <td>${emp.position}</td>
      <td>${emp.salary}</td>
    `;
    tbody.appendChild(row);
  });
}

// Add
const addForm = document.getElementById("addForm");
if (addForm) {
  addForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const formData = new FormData(addForm);
    const newEmp = {
      id: nextId++,
      name: formData.get("name"),
      email: formData.get("email"),
      position: formData.get("position"),
      salary: formData.get("salary")
    };
    employees.push(newEmp);
    saveEmployees();
    addForm.reset();
  });
}

// Update
const updateForm = document.getElementById("updateForm");
if (updateForm) {
  updateForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const formData = new FormData(updateForm);
    const id = parseInt(formData.get("id"));
    const index = employees.findIndex(emp => emp.id === id);
    if (index !== -1) {
      employees[index] = {
        id,
        name: formData.get("name"),
        email: formData.get("email"),
        position: formData.get("position"),
        salary: formData.get("salary")
      };
      saveEmployees();
      updateForm.reset();
    } else {
      alert("Employee not found");
    }
  });
}

// Delete
const deleteForm = document.getElementById("deleteForm");
if (deleteForm) {
  deleteForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const id = parseInt(new FormData(deleteForm).get("id"));
    employees = employees.filter(emp => emp.id !== id);
    saveEmployees();
    deleteForm.reset();
  });
}

if (document.getElementById("employeeTable")) renderTable();