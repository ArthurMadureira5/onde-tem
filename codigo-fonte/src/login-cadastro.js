document.querySelectorAll('[data-toggle-password]').forEach(button => {
    button.addEventListener('click', () => {
        const input = document.getElementById(button.dataset.togglePassword);
        const visible = input.type === 'text';

        input.type = visible ? 'password' : 'text';
        button.textContent = visible ? '◉' : '◎';
        button.setAttribute('aria-label', visible ? 'Mostrar senha' : 'Ocultar senha');
    });
});

document.querySelectorAll('[data-auth-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();

    const msg = form.querySelector('.message');
    const password = form.querySelector('[name="password"]');
    const confirmation = form.querySelector('[name="confirmPassword"]');

    if (confirmation && password.value !== confirmation.value) {
        msg.textContent = 'As senhas não coincidem.';
        return;
    }

    msg.textContent = 'Tela demonstrativa: o cadastro e o login ainda precisam ser integrados a um serviço de autenticação.';
}));

const recover = document.querySelector('[data-recover]');

if (recover) {
    recover.addEventListener('click', event => {
        event.preventDefault();
        document.querySelector('.message').textContent = 'Recuperação de senha ainda não implementada.';
    });
}