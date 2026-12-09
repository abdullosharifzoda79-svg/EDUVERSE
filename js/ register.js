
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;

    const message = document.getElementById("registerMessage");

    if (name.length < 2 || password.length < 6) {
        message.textContent = "Проверь имя и пароль!";
        message.style.color = "red";
        return;
    }

    const user = {
        name,
        email,
        phone,
        registeredAt: new Date().toLocaleDateString("ru-RU")
    };

    saveData("eduverse_user", user);

    message.textContent = "Регистрация прошла успешно! 🎉";
    message.style.color = "green";

    registerForm.reset();

    setTimeout(() => {
        showPage("profile");
    }, 1000);
});

function renderProfile() {
    const container = document.getElementById("profileContent");
    const user = getData("eduverse_user", null);

    if (!container) return;

    if (!user) {
        container.innerHTML = `
            <p>Ты ещё не зарегистрирован.</p>
            <button class="primary-btn" onclick="showPage('register')">
                Зарегистрироваться
            </button>
        `;
        return;
    }

    container.innerHTML = `
        <div class="profile-card">
            <div class="profile-avatar">👤</div>
            <h2>${escapeHTML(user.name)}</h2>
            <p>📧 ${escapeHTML(user.email)}</p>
            <p>📱 ${escapeHTML(user.phone)}</p>
            <p>Дата регистрации: ${escapeHTML(user.registeredAt)}</p>
            <button class="outline-btn" onclick="logout()">
                Выйти из аккаунта
            </button>
        </div>
    `;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function logout() {
    localStorage.removeItem("eduverse_user");
    renderProfile();
    showPage("home");
}
