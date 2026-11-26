
document.addEventListener("DOMContentLoaded", function () {

    let employees = JSON.parse(localStorage.getItem("employees")) || [];

    let payroll = JSON.parse(localStorage.getItem("payroll")) || [];

    const reportList = document.getElementById("reportList");
    const filterMonth = document.getElementById("filterMonth");

    // Total Employees
    document.getElementById("totalEmployees").textContent =
        employees.length;

    // Display Report
    function displayReport() {

        reportList.innerHTML = "";

        let month = filterMonth.value;

        let filteredRecords = payroll.filter(function (record) {

            return month === "" || record.month === month;

        });

        let total = 0;

        filteredRecords.forEach(function (record) {

            total += Number(record.netSalary);

            let row = document.createElement("tr");

            [
                record.id,
                record.name,
                record.month,
                "₹" + record.basicSalary,
                "₹" + record.allowance,
                "₹" + record.deduction,
                "₹" + record.netSalary
            ].forEach(function (value) {

                let cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });

            reportList.appendChild(row);

        });

        document.getElementById("totalRecords").textContent =
            filteredRecords.length;

        document.getElementById("totalSalary").textContent =
            "₹" + total.toLocaleString("en-IN");

    }

    filterMonth.addEventListener("change", displayReport);

    // Print Report
    window.printReport = function () {

        window.print();

    };

    displayReport();

});
