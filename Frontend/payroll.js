
document.addEventListener("DOMContentLoaded", function () {

    let employees = JSON.parse(localStorage.getItem("employees")) || [];
    let attendance = JSON.parse(localStorage.getItem("attendance")) || [];
    let payroll = JSON.parse(localStorage.getItem("payroll")) || [];

    const form = document.getElementById("payrollForm");
    const empId = document.getElementById("empId");
    const empName = document.getElementById("empName");
    const basicSalary = document.getElementById("basicSalary");
    const presentDays = document.getElementById("presentDays");
    const salaryMonth = document.getElementById("salaryMonth");
    const list = document.getElementById("payrollList");
    const result = document.getElementById("salaryResult");

    // Load Employee IDs
    employees.forEach(function (emp) {

        let option = document.createElement("option");

        option.value = emp.id;
        option.textContent = emp.id;

        empId.appendChild(option);

    });

    // Select Employee
    empId.addEventListener("change", function () {

        let selected = employees.find(emp => emp.id === empId.value);

        empName.value = selected ? selected.name : "";
        basicSalary.value = selected ? selected.salary : "";

        calculatePresentDays();

    });

    // Calculate Present Days
    function calculatePresentDays() {

        let month = salaryMonth.value;

        if (!empId.value || !month) {
            presentDays.value = "";
            return;
        }

        let count = attendance.filter(function (record) {

            return record.id === empId.value &&
                   record.date.startsWith(month) &&
                   record.status === "Present";

        }).length;

        presentDays.value = count;

    }

    salaryMonth.addEventListener("change", calculatePresentDays);

    // Display Payroll Records
    function displayPayroll() {

        list.innerHTML = "";

        payroll.forEach(function (record) {

            let row = document.createElement("tr");

            [
                record.id,
                record.name,
                record.month,
                "₹" + record.basicSalary,
                record.presentDays,
                "₹" + record.netSalary
            ].forEach(function (value) {

                let cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);

            });

            list.appendChild(row);

        });

    }

    // Calculate and Save Salary
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        let employee = employees.find(emp => emp.id === empId.value);

        if (!employee) {
            alert("Please select an employee!");
            return;
        }

        let month = salaryMonth.value;

        // Check duplicate payroll
        let duplicate = payroll.some(function (record) {

            return record.id === employee.id &&
                   record.month === month;

        });

        if (duplicate) {
            alert("Salary already processed for this employee and month!");
            return;
        }

        let basic = Number(basicSalary.value);
        let present = Number(presentDays.value);
        let allowance = Number(document.getElementById("allowance").value);
        let deduction = Number(document.getElementById("deduction").value);

        if (present === 0) {
            alert("No Present attendance found for this month!");
            return;
        }

        let year = Number(month.split("-")[0]);
        let monthNumber = Number(month.split("-")[1]);

        let totalDays = new Date(year, monthNumber, 0).getDate();

        // Salary Calculation
        let payableBasic = (basic / totalDays) * present;

        let netSalary = payableBasic + allowance - deduction;

        if (netSalary < 0) {
            alert("Deduction cannot be greater than the payable salary!");
            return;
        }

        payableBasic = Math.round(payableBasic);
        netSalary = Math.round(netSalary);

        let record = {

            id: employee.id,
            name: employee.name,
            month: month,
            basicSalary: basic,
            presentDays: present,
            allowance: allowance,
            deduction: deduction,
            netSalary: netSalary

        };

        // Save Payroll
        payroll.push(record);

        localStorage.setItem(
            "payroll",
            JSON.stringify(payroll)
        );

        result.textContent =
            "Net Salary: ₹" + netSalary;

        alert("Salary Processed Successfully!");

        form.reset();
        empName.value = "";
        basicSalary.value = "";
        presentDays.value = "";

        displayPayroll();

    });

    displayPayroll();

});
