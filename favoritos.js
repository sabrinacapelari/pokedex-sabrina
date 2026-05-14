/* ── FAVORITOS.JS ── */

/* ── HELPERS localStorage ── */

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
}

function esFavorito(id) {
    return getFavoritos().includes(id);
}


/* ── PAGINACIÓN ── */

const cartasGrupo          = document.querySelector(".cartasGrupo");
const botaoProximo         = document.getElementById("botaoProximo");
const botaoAnterior        = document.getElementById("botaoAnterior");

let paginaAtual = 0;
const quantidadePorPagina  = 12;

function getPokemonsFavoritos() {
    const favIds = getFavoritos();
    return pokemons.filter(p => favIds.includes(p.id));
}

function mostrarFavoritos() {
    cartasGrupo.innerHTML = "";

    const favs   = getPokemonsFavoritos();
    const inicio = paginaAtual * quantidadePorPagina;
    const fim    = inicio + quantidadePorPagina;
    const pagina = favs.slice(inicio, fim);

    if (pagina.length === 0) {
        cartasGrupo.innerHTML = `<p style="color:#fff; font-size:2.5vh; font-weight:700; text-shadow:0 2px 6px rgba(0,0,0,0.6);">Nenhum favorito ainda!</p>`;
        return;
    }

    pagina.forEach(pokemon => {
        cartasGrupo.innerHTML += `
            <div class="carta" data-id="${pokemon.id}">
                <div class="cartaTopoFavorito">
                    <p class="cartaId">#${String(pokemon.id).padStart(3, "0")}</p>
                    <button class="botaoDeckInativo" data-id="${pokemon.id}"></button>
                    <button class="botaoFavoritar favoritoAtivo" data-id="${pokemon.id}"></button>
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
            abrirModalFav(pokemon);
        });
    });

    // Click no botão favoritar (remove dos favoritos)
    document.querySelectorAll(".botaoFavoritar").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            toggleFavorito(id);
            mostrarFavoritos(); // re-renderiza
        });
    });
}


/* ── MODAL ── */

const modalPokemon  = document.getElementById("modalPokemon");
const fecharModal   = document.getElementById("fecharModal");
const cartaFlip     = document.getElementById("cartaFlip");
const botaoInfo     = document.getElementById("botaoInfo");
const girarCarta    = document.getElementById("girarCarta");

const modalId       = modalPokemon.querySelector(".cartaFrente .modalId");
const modalImagem   = modalPokemon.querySelector(".modalImagem");
const modalNome     = modalPokemon.querySelector(".modalNome");
const modalIdVerso  = modalPokemon.querySelector(".cartaVerso .modalId");
const infoValores   = modalPokemon.querySelectorAll(".infoValor");

function abrirModalFav(pokemon) {
    modalId.textContent        = `#${String(pokemon.id).padStart(3, "0")}`;
    modalImagem.src            = pokemon.imagen;
    modalImagem.alt            = pokemon.nombre;
    modalNome.textContent      = pokemon.nombre;
    modalIdVerso.textContent   = `#${String(pokemon.id).padStart(3, "0")}`;
    infoValores[0].textContent = pokemon.nombre;
    infoValores[1].textContent = pokemon.tipo;
    infoValores[2].textContent = pokemon.fraqueza;
    infoValores[3].textContent = pokemon.habilidade;
    infoValores[4].textContent = pokemon.peso;
    infoValores[5].textContent = pokemon.altura;

    cartaFlip.classList.remove("virar");
    modalPokemon.style.display = "flex";
}

function cerrarModal() {
    modalPokemon.style.display = "none";
    cartaFlip.classList.remove("virar");
}

if (botaoInfo)   botaoInfo.addEventListener("click",  (e) => { e.stopPropagation(); cartaFlip.classList.add("virar"); });
if (girarCarta)  girarCarta.addEventListener("click", (e) => { e.stopPropagation(); cartaFlip.classList.remove("virar"); });
if (fecharModal) fecharModal.addEventListener("click", cerrarModal);
modalPokemon.addEventListener("click", (e) => { if (e.target === modalPokemon) cerrarModal(); });


/* ── PAGINAÇÃO ── */

if (botaoProximo) {
    botaoProximo.addEventListener("click", () => {
        paginaAtual++;
        const total = Math.ceil(getPokemonsFavoritos().length / quantidadePorPagina);
        if (paginaAtual >= total) paginaAtual = 0;
        mostrarFavoritos();
    });
}

if (botaoAnterior) {
    botaoAnterior.addEventListener("click", () => {
        paginaAtual--;
        const total = Math.ceil(getPokemonsFavoritos().length / quantidadePorPagina);
        if (paginaAtual < 0) paginaAtual = total - 1;
        mostrarFavoritos();
    });
}


/* ── BOTÃO INICIO ── */

document.getElementById("botaoInicio").addEventListener("click", () => {
    window.location.href = "index.html";
});


mostrarFavoritos();
