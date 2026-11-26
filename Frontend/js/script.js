
alert("JavaScript Connected Successfully!");

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let message = document.getElementById("message");

    if (username === "admin" && password === "1234") {

        message.style.color = "green";
        message.innerHTML = "Login Successful!";

        // Create Login Session
        sessionStorage.setItem("loggedIn", "true");

        setTimeout(function() {
            window.location.href = "dashboard.html";
        }, 1000);

    } else {

        message.style.color = "red";
        message.innerHTML = "Invalid Username or Password!";

    }

});
