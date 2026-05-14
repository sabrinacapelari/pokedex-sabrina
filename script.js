const cartasGrupo    = document.querySelector(".cartasGrupo");
const botaoProximo   = document.getElementById("botaoProximo");
const botaoAnterior  = document.getElementById("botaoAnterior");
const filtroTexto    = document.getElementById("geracao");

// Modal
const modalPokemon   = document.getElementById("modalPokemon");
const modalFechar    = document.getElementById("modalFechar");
const cartaFlip      = document.querySelector(".cartaFlip");
const botaoInfo      = document.getElementById("botaoInfo");
const girarCarta     = document.getElementById("girarCarta");

// Elementos da frente
const modalId        = modalPokemon.querySelector(".cartaFrente .modalId");
const modalImagem    = modalPokemon.querySelector(".modalImagem");
const modalNome      = modalPokemon.querySelector(".modalNome");

// Elementos do verso
const modalIdVerso   = modalPokemon.querySelector(".cartaVerso .modalId");
const infoValores    = modalPokemon.querySelectorAll(".infoValor");
// infoValores[0]=Nome, [1]=Tipo, [2]=Fraqueza, [3]=Habilidade, [4]=Altura, [5]=Peso

let paginaAtual = 0;
const quantidadePorPagina = 12;
let pokemonsFiltrados = pokemons;


/* ── FAVORITOS (localStorage) ── */

function getFavoritos() {
    return JSON.parse(localStorage.getItem("favoritos") || "[]");
}

function salvarFavoritos(favs) {
    localStorage.setItem("favoritos", JSON.stringify(favs));
}

function toggleFavorito(id) {
    let favs = getFavoritos();
    if (favs.includes(id)) {
        favs = favs.filter(f => f !== id);
    } else {
        favs.push(id);
    }
    salvarFavoritos(favs);
    return favs.includes(id);
}

function esFavorito(id) {
    return getFavoritos().includes(id);
}


/* ── RENDERIZAR CARTAS ── */

function mostrarPokemons() {
    cartasGrupo.innerHTML = "";

    const inicio = paginaAtual * quantidadePorPagina;
    const fim    = inicio + quantidadePorPagina;
    const pokemonsPagina = pokemonsFiltrados.slice(inicio, fim);

    pokemonsPagina.forEach(pokemon => {
        const favAtivo = esFavorito(pokemon.id) ? "favoritoAtivo" : "";
        cartasGrupo.innerHTML += `
            <div class="carta" data-id="${pokemon.id}">
                <div class="cartaTopo">
                    <p class="cartaId">#${String(pokemon.id).padStart(3, "0")}</p>
                    <button class="botaoFavoritar ${favAtivo}" data-id="${pokemon.id}"></button>
                </div>
                <img src="${pokemon.imagen}" alt="${pokemon.nombre}" class="cartaImagem">
                <p class="cartaNome">${pokemon.nombre}</p>
            </div>
        `;
    });

    // Click na carta abre modal
    document.querySelectorAll(".carta").forEach(carta => {
        carta.addEventListener("click", () => {
            const id = parseInt(carta.dataset.id);
            const pokemon = pokemons.find(p => p.id === id);
            abrirModal(pokemon);
        });
    });

    // Click no botão favoritar (sem propagar para a carta)
    document.querySelectorAll(".botaoFavoritar").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            toggleFavorito(id);
            btn.classList.toggle("favoritoAtivo");
        });
    });
}


/* ── MODAL ── */

function abrirModal(pokemon) {
    // Preenche frente
    modalId.textContent      = `#${String(pokemon.id).padStart(3, "0")}`;
    modalImagem.src          = pokemon.imagen;
    modalImagem.alt          = pokemon.nombre;
    modalNome.textContent    = pokemon.nombre;

    // Preenche verso
    modalIdVerso.textContent   = `#${String(pokemon.id).padStart(3, "0")}`;
    infoValores[0].textContent = pokemon.nombre;
    infoValores[1].textContent = pokemon.tipo;
    infoValores[2].textContent = pokemon.fraqueza;
    infoValores[3].textContent = pokemon.habilidade;
    infoValores[4].textContent = pokemon.peso;
    infoValores[5].textContent = pokemon.altura;

    // Garante que abre sempre na frente
    cartaFlip.classList.remove("virar");

    // Exibe modal
    modalPokemon.style.display = "flex";
}

function fecharModal() {
    modalPokemon.style.display = "none";
    cartaFlip.classList.remove("virar");
}

// Botão info (frente → verso)
if (botaoInfo) {
    botaoInfo.addEventListener("click", (e) => {
        e.stopPropagation();
        cartaFlip.classList.add("virar");
    });
}

// Botão girar (verso → frente)
if (girarCarta) {
    girarCarta.addEventListener("click", (e) => {
        e.stopPropagation();
        cartaFlip.classList.remove("virar");
    });
}

// Fechar pelo X
if (modalFechar) {
    modalFechar.addEventListener("click", fecharModal);
}

// Fechar clicando fora da carta
modalPokemon.addEventListener("click", (e) => {
    if (e.target === modalPokemon) fecharModal();
});


/* ── FILTROS E PAGINAÇÃO ── */

filtroTexto.addEventListener("change", () => {
    const valorGeracao = filtroTexto.value;

    pokemonsFiltrados = valorGeracao === "todas"
        ? pokemons
        : pokemons.filter(p => p.generacion == valorGeracao);

    paginaAtual = 0;
    mostrarPokemons();
});

botaoProximo.addEventListener("click", () => {
    paginaAtual++;
    const totalPaginas = Math.ceil(pokemonsFiltrados.length / quantidadePorPagina);
    if (paginaAtual >= totalPaginas) paginaAtual = 0;
    mostrarPokemons();
});

botaoAnterior.addEventListener("click", () => {
    paginaAtual--;
    const totalPaginas = Math.ceil(pokemonsFiltrados.length / quantidadePorPagina);
    if (paginaAtual < 0) paginaAtual = totalPaginas - 1;
    mostrarPokemons();
});


mostrarPokemons();


/* ── MODAL LOGIN / CADASTRO ── */

const menuLogin      = document.getElementById("menuLogin");
const modalLogin     = document.getElementById("modalLogin");
const modalCadastro  = document.getElementById("modalCadastro");
const linkCadastro   = modalLogin?.querySelector(".linkCadastro");
const linkJaTenho    = modalCadastro?.querySelector(".linkCadastro");

// Botão favoritos → navega para favoritos.html
const botaoFavoritos = document.getElementById("botaoFavoritos");
if (botaoFavoritos) {
    botaoFavoritos.addEventListener("click", () => {
        window.location.href = "favoritos.html";
    });
}

function abrirLogin() {
    modalLogin.style.display = "flex";
    modalCadastro.style.display = "none";
}

function abrirCadastro() {
    modalCadastro.style.display = "flex";
    modalLogin.style.display = "none";
}

function fecharModaisLogin() {
    modalLogin.style.display = "none";
    modalCadastro.style.display = "none";
}

if (menuLogin)     menuLogin.addEventListener("click", abrirLogin);
if (linkCadastro)  linkCadastro.addEventListener("click", (e) => { e.preventDefault(); abrirCadastro(); });
if (linkJaTenho)   linkJaTenho.addEventListener("click",  (e) => { e.preventDefault(); abrirLogin(); });

// Fechar clicando fora do painel
[modalLogin, modalCadastro].forEach(modal => {
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) fecharModaisLogin();
        });
    }
});
