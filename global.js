// CHECK LOGIN STATUS
function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
}

// UPDATE NAVBAR
function updateNavbar() {
    const user = getCurrentUser();
    const nav = document.getElementById("authArea");

    if (!nav) return;

    if (user) {
        nav.innerHTML = `
            <li class="nav-item">
                <span class="nav-link">👋 ${user.name}</span>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="#" onclick="logout()">Logout</a>
            </li>
        `;
    } else {
        nav.innerHTML = `
            <li class="nav-item">
                <a class="nav-link" href="auth.html">Login</a>
            </li>
        `;
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

// RUN ON LOAD
document.addEventListener("DOMContentLoaded", updateNavbar);