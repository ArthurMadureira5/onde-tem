document.querySelectorAll('[data-toggle-password]').forEach(button => {
    button.addEventListener('click', () => {
        const input = document.getElementById(button.dataset.togglePassword);
        const visible = input.type === 'text';

        input.type = visible ? 'password' : 'text';
        button.textContent = visible ? '◉' : '◎';
        button.setAttribute('aria-label', visible ? 'Mostrar senha' : 'Ocultar senha');
    });
});

const USERS_KEY = 'ondeTemUsuarios';
const LOGGED_USER_KEY = 'ondeTemUsuarioLogado';

function readUsers() {
    try {
        const users = JSON.parse(localStorage.getItem(USERS_KEY));

        return Array.isArray(users) ? users : [];
    } catch (error) {
        return [];
    }
}

function saveData(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        return false;
    }
}

document.querySelectorAll('[data-auth-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();

    const msg = form.querySelector('.message');
    const name = form.querySelector('[name="name"]');
    const email = form.querySelector('[name="email"]').value.trim().toLowerCase();
    const password = form.querySelector('[name="password"]');
    const confirmation = form.querySelector('[name="confirmPassword"]');
    const users = readUsers();

    if (confirmation && password.value !== confirmation.value) {
        msg.textContent = 'As senhas não coincidem.';
        return;
    }

    if (name) {
        if (users.some(user => user.email === email)) {
            msg.textContent = 'Já existe uma conta com este e-mail.';
            return;
        }

        users.push({ name: name.value.trim(), email, password: password.value });

        if (!saveData(USERS_KEY, users)) {
            msg.textContent = 'Não foi possível salvar o cadastro neste navegador.';
            return;
        }

        msg.textContent = 'Cadastro realizado com sucesso. Redirecionando para o login...';
        setTimeout(() => {
            location.href = 'login.html';
        }, 1200);
        return;
    }

    const user = users.find(item => item.email === email && item.password === password.value);

    if (!user) {
        msg.textContent = 'E-mail ou senha inválidos.';
        return;
    }

    saveData(LOGGED_USER_KEY, { name: user.name, email: user.email });

    msg.textContent = `Bem-vindo, ${user.name}!`;
    setTimeout(() => {
        location.href = 'home-page.html';
    }, 800);
}));

const recover = document.querySelector('[data-recover]');

if (recover) {
    recover.addEventListener('click', event => {
        event.preventDefault();
        document.querySelector('.message').textContent = 'Recuperação de senha ainda não implementada.';
    });
}