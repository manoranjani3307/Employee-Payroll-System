
document.addEventListener("DOMContentLoaded", function () {

    // Load saved employees
    let employees = JSON.parse(localStorage.getItem("employees")) || [];

    const form = document.getElementById("employeeForm");
    const list = document.getElementById("employeeList");

    // Display employees
    function displayEmployees() {

        list.innerHTML = "";

        employees.forEach(function (emp) {

            let row = document.createElement("tr");

            [emp.id, emp.name, emp.department,
             emp.type, "₹" + emp.salary, emp.phone]
            .forEach(function (value) {

                let cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);

            });

            list.appendChild(row);
        });
    }

    // Add employee
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        let employee = {
            id: document.getElementById("empId").value.trim(),
            name: document.getElementById("empName").value.trim(),
            age: document.getElementById("age").value,
            department: document.getElementById("department").value.trim(),
            type: document.getElementById("empType").value,
            salary: document.getElementById("salary").value,
            phone: document.getElementById("phone").value,
            email: document.getElementById("email").value.trim()
        };

        // Duplicate ID check
        if (employees.some(emp => emp.id === employee.id)) {
            alert("Employee ID already exists!");
            return;
        }

        // Save employee
        employees.push(employee);

        localStorage.setItem(
            "employees",
            JSON.stringify(employees)
        );

        // Success message
        alert("Employee Added Successfully!");

        // Clear form
        form.reset();

        // Update employee table
        displayEmployees();

    });

    // Show saved records
    displayEmployees();

});
