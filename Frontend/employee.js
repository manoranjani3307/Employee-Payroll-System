
document.addEventListener("DOMContentLoaded", function () {

    let employees = JSON.parse(localStorage.getItem("employees")) || [];

    const form = document.getElementById("employeeForm");
    const tableBody = document.getElementById("employeeTableBody");
    const emptyMessage = document.getElementById("emptyMessage");
    const submitBtn = document.getElementById("submitBtn");

    let editIndex = -1;

    // Display Employees
    function displayEmployees() {

        tableBody.innerHTML = "";

        emptyMessage.style.display =
            employees.length === 0 ? "block" : "none";

        employees.forEach(function (emp, index) {

            let row = document.createElement("tr");

            let values = [
                emp.id,
                emp.name,
                emp.email,
                emp.phone,
                emp.department,
                emp.type || emp.designation || "-",
                emp.date,
                "₹" + emp.salary
            ];

            values.forEach(function (value) {
                let cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            let actionCell = document.createElement("td");

            let editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.type = "button";

            editBtn.addEventListener("click", function () {
                editEmployee(index);
            });

            let deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.type = "button";

            deleteBtn.addEventListener("click", function () {
                deleteEmployee(index);
            });

            actionCell.appendChild(editBtn);
            actionCell.appendChild(deleteBtn);

            row.appendChild(actionCell);
            tableBody.appendChild(row);

        });
    }

    // Add or Update Employee
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        let employee = {

            id: document.getElementById("empId").value.trim(),
            name: document.getElementById("empName").value.trim(),
            email: document.getElementById("empEmail").value.trim(),
            phone: document.getElementById("empPhone").value.trim(),
            department: document.getElementById("empDepartment").value,
            type: document.getElementById("empType").value,
            date: document.getElementById("empDate").value,
            salary: document.getElementById("empSalary").value

        };

        if (!employee.type) {
            alert("Please select Employment Type!");
            return;
        }

        let duplicate = employees.some(function (emp, index) {
            return emp.id === employee.id && index !== editIndex;
        });

        if (duplicate) {
            alert("Employee ID already exists!");
            return;
        }

        if (editIndex === -1) {

            employees.push(employee);
            alert("Employee Added Successfully!");

        } else {

            employees[editIndex] = employee;
            alert("Employee Updated Successfully!");

            editIndex = -1;
            submitBtn.textContent = "Add Employee";

        }

        localStorage.setItem("employees", JSON.stringify(employees));

        form.reset();
        displayEmployees();

    });

    // Edit Employee
    function editEmployee(index) {

        let emp = employees[index];

        document.getElementById("empId").value = emp.id;
        document.getElementById("empName").value = emp.name;
        document.getElementById("empEmail").value = emp.email;
        document.getElementById("empPhone").value = emp.phone;
        document.getElementById("empDepartment").value = emp.department;
        document.getElementById("empType").value =
            emp.type || "";

        document.getElementById("empDate").value = emp.date;
        document.getElementById("empSalary").value = emp.salary;

        editIndex = index;

        submitBtn.textContent = "Update Employee";

        form.scrollIntoView({ behavior: "smooth" });

    }

    // Delete Employee
    function deleteEmployee(index) {

        if (confirm("Are you sure you want to delete this employee?")) {

            employees.splice(index, 1);

            localStorage.setItem("employees", JSON.stringify(employees));

            displayEmployees();

            alert("Employee Deleted Successfully!");

        }
    }

    displayEmployees();

});
