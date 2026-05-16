JavaScript

document.getElementById("LoginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;

    localStorage.setItem("username", username);

    window.location.href = "dashboard.html";
});

