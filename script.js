let cardContainer = document.querySelector(".card-container");
let dados = [];

// Adiciona um "ouvinte" que espera a página carregar
document.addEventListener("DOMContentLoaded", async () => {
    await carregarDados(); // Carrega os dados dos filmes

    // Encontra o campo de busca e adiciona um evento que dispara a cada tecla digitada
    const campoBusca = document.getElementById('busca-input');
    campoBusca.addEventListener('input', iniciarBusca);
});

async function carregarDados() {
    try {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    } catch (error) {
        console.error("Erro ao carregar os dados dos filmes:", error);
    }
}

function iniciarBusca() {
    const termoBusca = document.getElementById('busca-input').value.toLowerCase();
    const filmesFiltrados = dados.filter(filme => {
        // Converte o ano para string para que possamos pesquisar nele
        const anoString = filme.Ano.toString();

        return filme.Nome.toLowerCase().includes(termoBusca) ||
               anoString.includes(termoBusca) ||
               filme.Duração.toLowerCase().includes(termoBusca) ||
               filme.Resumo.toLowerCase().includes(termoBusca);
    });
    renderizarCards(filmesFiltrados);
}

function renderizarCards(filmes) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar os novos
    for (let dado of filmes) {
            let article = document.createElement("article");
            article.classList.add("card"); // Adiciona a classe ao novo article

            // Cria o conteúdo HTML inicial do card
            let cardContent = `
            <h2>${dado.Nome}</h2>
            <p>${dado.Ano}</p>
            <p>${dado.Duração}</p>
            <p>${dado.Resumo}</p>
            <div class="card-links">
            `;

            // Percorre a lista de links e adiciona cada um ao conteúdo do card
            dado.links.forEach(link => {
                cardContent += `<a href="${link.url}" target="_blank">${link.texto}</a>`;
            });

            cardContent += `</div>`; // Fecha a div dos links

            article.innerHTML = cardContent; // Define o conteúdo final do article
            cardContainer.appendChild(article);
        }
}