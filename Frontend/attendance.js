
document.addEventListener("DOMContentLoaded", function () {

    let employees = JSON.parse(localStorage.getItem("employees")) || [];

    let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

    const form = document.getElementById("attendanceForm");
    const empId = document.getElementById("empId");
    const empName = document.getElementById("empName");
    const list = document.getElementById("attendanceList");

    // Load Employee IDs
    employees.forEach(function (emp) {

        let option = document.createElement("option");

        option.value = emp.id;
        option.textContent = emp.id;

        empId.appendChild(option);

    });

    // Display Employee Name
    empId.addEventListener("change", function () {

        let selected = employees.find(emp => emp.id === empId.value);

        empName.value = selected ? selected.name : "";

    });

    // Display Attendance Records
    function displayAttendance() {

        list.innerHTML = "";

        attendance.forEach(function (record) {

            let row = document.createElement("tr");

            [record.id, record.name, record.date, record.status]
            .forEach(function (value) {

                let cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });

            list.appendChild(row);

        });

    }

    // Save Attendance
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        let date = document.getElementById("attDate").value;
        let status = document.getElementById("status").value;

        let duplicate = attendance.some(function (record) {
            return record.id === empId.value && record.date === date;
        });

        if (duplicate) {
            alert("Attendance already marked for this employee!");
            return;
        }

        let record = {
            id: empId.value,
            name: empName.value,
            date: date,
            status: status
        };

        attendance.push(record);

        localStorage.setItem(
            "attendance",
            JSON.stringify(attendance)
        );

        alert("Attendance Saved Successfully!");

        form.reset();
        empName.value = "";

        displayAttendance();

    });

    displayAttendance();

});
