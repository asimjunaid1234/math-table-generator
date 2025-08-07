function generateTables() {
  const numberInput = document.getElementById("numberInput").value.trim();
  const error = document.getElementById("errorMsg");
  const tablesContainer = document.getElementById("tablesContainer");

  error.textContent = "";
  tablesContainer.innerHTML = "";

  const num = parseFloat(numberInput);

  if (isNaN(num) || num < 0 || num > 10000) {
    error.textContent = "Please enter a valid number between 0 and 10,000.";
    return;
  }

  const addTable = createTable(num, '+', 'add');
  const subTable = createTable(num, '-', 'sub');
  const mulTable = createTable(num, '*', 'mul');
  const divTable = createTable(num, '/', 'div');

  const group1 = document.createElement("div");
  group1.className = "table-group";
  group1.appendChild(addTable);
  group1.appendChild(subTable);

  const group2 = document.createElement("div");
  group2.className = "table-group";
  group2.appendChild(mulTable);
  group2.appendChild(divTable);

  tablesContainer.appendChild(group1);
  tablesContainer.appendChild(group2);
}

function createTable(number, operator, className) {
  const table = document.createElement("table");
  table.classList.add(className);

  const operatorNames = {
    '+': 'Addition',
    '-': 'Subtraction',
    '*': 'Multiplication',
    '/': 'Division'
  };

  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");
  const headerCell = document.createElement("th");
  headerCell.colSpan = 1;
  headerCell.textContent = `${operatorNames[operator]}: ${operator}`;
  headerRow.appendChild(headerCell);
  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");

  for (let i = 1; i <= 10; i++) {
    const row = document.createElement("tr");
    let result;

    switch (operator) {
      case '+': result = i + number; break;
      case '-': result = i - number; break;
      case '*': result = i * number; break;
      case '/': result = number === 0 ? "∞" : (i / number).toFixed(2); break;
    }

    row.innerHTML = `
      <td>${i} ${operator} ${number} = ${result}</td>
    `;
    tbody.appendChild(row);
  }

  table.appendChild(tbody);
  return table;
}

function resetAll() {
  document.getElementById("numberInput").value = "";
  document.getElementById("errorMsg").textContent = "";
  document.getElementById("tablesContainer").innerHTML = "";
  document.getElementById("calcNum1").value = "";
  document.getElementById("calcNum2").value = "";
  document.getElementById("calcResult").textContent = "";
  document.getElementById("calcError").textContent = "";
}

function calculate(op) {
  const n1 = parseFloat(document.getElementById("calcNum1").value.trim());
  const n2 = parseFloat(document.getElementById("calcNum2").value.trim());
  const resultDiv = document.getElementById("calcResult");
  const errorDiv = document.getElementById("calcError");

  resultDiv.textContent = "";
  errorDiv.textContent = "";

  if (isNaN(n1) || isNaN(n2)) {
    errorDiv.textContent = "Please enter valid numbers in both fields.";
    return;
  }

  let result;
  switch (op) {
    case '+': result = n1 + n2; break;
    case '-': result = n1 - n2; break;
    case '*': result = n1 * n2; break;
    case '/':
      if (n2 === 0) {
        errorDiv.textContent = "Cannot divide by zero.";
        return;
      }
      result = n1 / n2;
      break;
  }

  resultDiv.textContent = `Result: ${n1} ${op} ${n2} = ${result}`;
}
