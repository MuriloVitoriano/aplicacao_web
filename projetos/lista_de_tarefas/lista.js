// Seleciona o botão e adiciona evento
document.getElementById('addTaskBtn').addEventListener('click', addTask);

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskPriority = document.getElementById('taskPriority');
    const taskDeadline = document.getElementById('taskDeadline');

    let taskText = taskInput.value.trim();
    if (!taskText) return;

    let tableId;
    if (taskPriority.value === "Alta") tableId = "highPriority";
    else if (taskPriority.value === "Média") tableId = "mediumPriority";
    else tableId = "lowPriority";

    const tableBody = document.querySelector(`#${tableId} tbody`);

    const row = document.createElement("tr");
    row.classList.add('fade-in');

    const indexCell = document.createElement("td");
    const taskCell = document.createElement("td");
    const deadlineCell = document.createElement("td");

    taskCell.textContent = taskText;

    const deadlineDate = new Date(taskDeadline.value);
    const formattedDate = deadlineDate.toLocaleDateString('pt-BR');
    deadlineCell.textContent = formattedDate;

    // Calcula diferença de dias
    const today = new Date();
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Adiciona classe à linha
    if (diffDays < 0) row.classList.add('overdue');
    else if (diffDays <= 2) row.classList.add('soon');
    else if (diffDays <= 5) row.classList.add('week');
    else row.classList.add('future');

    row.appendChild(indexCell);
    row.appendChild(taskCell);
    row.appendChild(deadlineCell);

    tableBody.appendChild(row);
    sortTableByDate(tableBody);
    updateTaskNumbers(tableBody);

    // Remove ao clicar
    row.onclick = () => {
        row.classList.add('fade-out');
        row.addEventListener('animationend', () => {
            row.remove();
            updateTaskNumbers(tableBody);
        });
    };

    taskInput.value = "";
    taskDeadline.value = "";
    taskPriority.value = "Baixa";
}

function updateTaskNumbers(tableBody) {
    const rows = tableBody.querySelectorAll("tr");
    rows.forEach((row, index) => {
        row.cells[0].textContent = index + 1;
    });
}

function sortTableByDate(tableBody) {
    const rows = Array.from(tableBody.querySelectorAll("tr"));
    rows.sort((a, b) => {
        const dateA = new Date(a.cells[2].textContent.split('/').reverse().join('-'));
        const dateB = new Date(b.cells[2].textContent.split('/').reverse().join('-'));
        return dateA - dateB;
    });
    rows.forEach(row => tableBody.appendChild(row));
}
