const form = document.querySelector("form");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const button = document.querySelector(".login-button");

// DATA LOGIN DUMMY (anggap dari database)
const USER_DATA = {
    username: "admin",
    email: "admin@gmail.com",
    password: "123456"
};

function setError(input) {
    input.style.borderColor = "#e63946";
}

function setSuccess(input) {
    input.style.borderColor = "#2a9d8f";
}

function resetStyle() {
    [usernameInput, emailInput, passwordInput].forEach(input => {
        input.style.borderColor = "#ccc";
    });
}

form.addEventListener("submit", function (e) {
    e.preventDefault();
    resetStyle();

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // VALIDASI KOSONG
    if (!username || !email || !password) {
        if (!username) setError(usernameInput);
        if (!email) setError(emailInput);
        if (!password) setError(passwordInput);

        alert("Login gagal ❌\nSemua field wajib diisi");
        return;
    }

    // CEK LOGIN
    if (
        username === USER_DATA.username &&
        email === USER_DATA.email &&
        password === USER_DATA.password
    ) {
        // LOGIN BERHASIL
        setSuccess(usernameInput);
        setSuccess(emailInput);
        setSuccess(passwordInput);

        button.value = "Login Berhasil ✓";
        button.style.background = "#2a9d8f";
        button.disabled = true; window.location.href = "dashboard.php"

        alert("Login berhasil 🎉");

        // contoh redirect
        // window.location.href = "dashboard.html";
    } else {
        // LOGIN GAGAL
        setError(usernameInput);
        setError(emailInput);
        setError(passwordInput);

        button.value = "Login Gagal ✕";
        button.style.background = "#e63946";

        setTimeout(() => {
            button.value = "Submit";
            button.style.background = "#105de3";
        }, 1000);

        alert("Login gagal ❌\ Username / Email / Password salah");
    }
});