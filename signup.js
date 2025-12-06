document.getElementById("signupBtn").addEventListener("click", async function () {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const response = await fetch("http://127.0.0.1:5000/signup", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (data.status === "success") {
        alert("Signup successful!");
        window.location.href = "login.html";
    } else {
        alert("Signup failed: " + data.message);
    }
});
