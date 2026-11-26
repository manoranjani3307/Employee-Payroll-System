
// Check Login Session

if (sessionStorage.getItem("loggedIn") !== "true") {
    window.location.href = "index.html";
}

// Logout Function

function logout() {

    let confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {

        sessionStorage.removeItem("loggedIn");

        window.location.href = "index.html";

    }

}
