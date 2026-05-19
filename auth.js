let users = JSON.parse(localStorage.getItem("users")) || [];
let isLogin = true;

// Toggle UI
function toggleForm() {
    isLogin = !isLogin;

    document.getElementById("formTitle").innerText = isLogin ? "Login" : "Signup";
    document.querySelector("button").innerText = isLogin ? "Login" : "Signup";
    document.getElementById("toggleText").innerText = isLogin 
        ? "Don't have an account?" 
        : "Already have an account?";
    
    document.getElementById("toggleLink").innerText = isLogin 
        ? "Signup" 
        : "Login";

    document.getElementById("extraFields").style.display = isLogin ? "none" : "block";
}

// MAIN FUNCTION
function handleAuth() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (isLogin) {
        // LOGIN
        const user = users.find(u => u.username === username && u.password === password);

        if (user) {
            alert("Welcome " + user.name + " 🎉");
            localStorage.setItem("currentUser", JSON.stringify(user));
            window.location.href = "index.html";
        } else {
            alert("Invalid Credentials ❌");
        }

    } else {
        // SIGNUP
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;

        if (!name || !email || !username || !password) {
            alert("Fill all fields ⚠️");
            return;
        }

        const exists = users.find(u => u.username === username || u.email === email);

        if (exists) {
            alert("User already exists ⚠️");
            return;
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            username,
            password
        };

        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        console.log("All Users:", users);

        alert("Signup Successful ✅");

        toggleForm();
    }
}