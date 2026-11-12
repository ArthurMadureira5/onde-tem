const botaoTema = document.querySelector('.botao-tema');

function aplicarTema(escuro) {
    document.body.classList.toggle('tema-escuro', escuro);
}

try {
    aplicarTema(localStorage.getItem('temaEscuro') === 'sim');
} catch (erro) {
    aplicarTema(false);
}

if (botaoTema) {
    botaoTema.addEventListener('click', function () {
        const escuro = !document.body.classList.contains('tema-escuro');

        aplicarTema(escuro);

        try {
            localStorage.setItem('temaEscuro', escuro ? 'sim' : 'nao');
        } catch (erro) {}
    });
}
