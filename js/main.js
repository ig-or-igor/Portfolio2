// Destaca a sombra do menu superior quando o usuário rola a página para baixo
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    // Adiciona a classe 'scrolled' se a rolagem passar de 50 pixels, e remove se voltar ao topo
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// Atualiza o ano no rodapé automaticamente para não ficar desatualizado
const paragrafoFooter = document.querySelector('footer p');
const anoAtual = new Date().getFullYear();

if (paragrafoFooter) {
    paragrafoFooter.innerHTML = `&copy; ${anoAtual} Igor Borges Teixeira.`;
}

// Alerta simples nos links sociais do rodapé enquanto você não coloca os links reais
const linksSociais = document.querySelectorAll('.social-links a');

linksSociais.forEach((link) => {
    link.addEventListener('click', (evento) => {
        // Evita que a página pule para o topo por causa do href="#"
        evento.preventDefault();
        alert(`Em breve: meu perfil no ${link.textContent}!`);
    });
});