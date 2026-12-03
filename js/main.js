// Faz os cards de projeto crescerem ao passar o mouse
const cardsProjeto = document.querySelectorAll('.projeto-card');

cardsProjeto.forEach((card) => {
    // Suaviza a animação de crescimento via JS
    card.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease';

    card.addEventListener('mouseenter', () => {
        // Aumenta o tamanho do card em 20% (se achar grande demais, troque 1.2 por 1.06)
        card.style.transform = 'scale(1.2)';
        card.style.zIndex = '10'; // Garante que o card ampliado fique por cima dos vizinhos
    });

    card.addEventListener('mouseleave', () => {
        // Volta ao tamanho normal quando o mouse sai
        card.style.transform = 'scale(1)';
        card.style.zIndex = '1';
    });
});

// Efeito de digitação letra por letra no título principal do banner
const tituloHero = document.querySelector('#hero h1');

if (tituloHero) {
    const textoOriginal = tituloHero.textContent;
    tituloHero.textContent = ''; // Limpa o texto para começar a digitar do zero
    let indice = 0;

    const intervaloDigitacao = setInterval(() => {
        tituloHero.textContent += textoOriginal[indice];
        indice++;

        // Para o intervalo quando terminar todas as letras
        if (indice >= textoOriginal.length) {
            clearInterval(intervaloDigitacao);
        }
    }, 60); // Velocidade em milissegundos entre cada letra
}

// Destaca no menu superior qual seção está visível na tela enquanto você rola
const secoes = document.querySelectorAll('main section');
const linksMenu = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let secaoAtual = '';

    secoes.forEach((secao) => {
        const topoSecao = secao.offsetTop - 150;
        if (window.scrollY >= topoSecao) {
            secaoAtual = secao.getAttribute('id');
        }
    });

    linksMenu.forEach((link) => {
        // Pinta de rosa o link correspondente à seção atual e limpa os outros
        if (link.getAttribute('href') === `#${secaoAtual}`) {
            link.style.color = 'var(--cor-primaria)';
            link.style.fontWeight = '700';
        } else {
            link.style.color = '';
            link.style.fontWeight = '';
        }
    });
});

// Intercepta o envio do formulário de contato para mostrar confirmação sem recarregar a página
const formContato = document.querySelector('.contato-form');

if (formContato) {
    formContato.addEventListener('submit', (evento) => {
        evento.preventDefault(); // Evita o erro de página não encontrada ao enviar
        const nomeUsuario = document.querySelector('#nome').value;
        alert(`Obrigado pelo contato, ${nomeUsuario}! Sua mensagem foi registrada.`);
        formContato.reset(); // Limpa os campos do formulário
    });
}

// Atualiza o ano no rodapé automaticamente e avisa nos links sociais vazios
const paragrafoFooter = document.querySelector('footer p');
if (paragrafoFooter) {
    paragrafoFooter.innerHTML = `&copy; ${new Date().getFullYear()} Igor Borges Teixeira.`;
}

document.querySelectorAll('.social-links a').forEach((link) => {
    link.addEventListener('click', (evento) => {
        evento.preventDefault();
        alert(`Em breve: meu perfil no ${link.textContent}!`);
    });
});