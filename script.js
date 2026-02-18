document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const showRegisterBtn = document.getElementById('show-register');
    const showLoginBtn = document.getElementById('show-login');

    // Переключение на регистрацию
    showRegisterBtn.addEventListener('click', () => {
        loginForm.classList.add('auth__form--hidden');
        registerForm.classList.remove('auth__form--hidden');
    });

    // Переключение на вход
    showLoginBtn.addEventListener('click', () => {
        registerForm.classList.add('auth__form--hidden');
        loginForm.classList.remove('auth__form--hidden');
    });

    // Обработка отправки (заглушка)
    const forms = document.querySelectorAll('.auth__form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Данные отправлены! (Имитация входа)');
        });
    });
});