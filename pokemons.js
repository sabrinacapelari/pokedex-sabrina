const pokemons = [

{
    id: 1,
    nombre: "Bulbasaur",
    tipo: "grama",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
    fraqueza: "Fogo",
    habilidade: "Grossura",
    peso: "6.9 kg",
    altura: "0.7 m",
    favorito: true,
    deck: "ativo"
},

{
    id: 2,
    nombre: "Charmander",
    tipo: "fogo",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png",
    fraqueza: "Água",
    habilidade: "Chama",
    peso: "8.5 kg",
    altura: "0.6 m",
    favorito: true,
    deck: "ativo"
},

{
    id: 3,
    nombre: "Clefairy",
    tipo: "hada",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/35.png",
    fraqueza: "Aço",
    habilidade: "Encanto",
    peso: "7.5 kg",
    altura: "0.6 m",
    favorito: false,
    deck: "inativo"
},

{
    id: 4,
    nombre: "Ekans",
    tipo: "venenoso",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/23.png",
    fraqueza: "Terra",
    habilidade: "Intimidação",
    peso: "6.9 kg",
    altura: "2.0 m",
    favorito: false,
    deck: "inativo"
},

{
    id: 5,
    nombre: "Nidoran",
    tipo: "venenoso",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/32.png",
    fraqueza: "Terra",
    habilidade: "Ponto Tóxico",
    peso: "9.0 kg",
    altura: "0.5 m",
    favorito: false,
    deck: "inativo"
},

{
    id: 6,
    nombre: "Jigglypuff",
    tipo: "hada",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png",
    fraqueza: "Aço",
    habilidade: "Canto",
    peso: "5.5 kg",
    altura: "0.5 m",
    favorito: true,
    deck: "inativo"
},

{
    id: 7,
    nombre: "Pikachu",
    tipo: "elétrico",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    fraqueza: "Terra",
    habilidade: "Eletricidade Estática",
    peso: "6.0 kg",
    altura: "0.4 m",
    favorito: true,
    deck: "ativo"
},

{
    id: 8,
    nombre: "Sandshrew",
    tipo: "terra",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/27.png",
    fraqueza: "Água",
    habilidade: "Areia",
    peso: "12.0 kg",
    altura: "0.6 m",
    favorito: false,
    deck: "inativo"
},

{
    id: 9,
    nombre: "Squirtle",
    tipo: "água",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
    fraqueza: "Elétrico",
    habilidade: "Torrente",
    peso: "9.0 kg",
    altura: "0.5 m",
    favorito: true,
    deck: "ativo"
},

{
    id: 10,
    nombre: "Vulpix",
    tipo: "fogo",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/37.png",
    fraqueza: "Água",
    habilidade: "Flash Fire",
    peso: "9.9 kg",
    altura: "0.6 m",
    favorito: false,
    deck: "inativo"
},

{
    id: 11,
    nombre: "Pikachu",
    tipo: "elétrico",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    fraqueza: "Terra",
    habilidade: "Eletricidade Estática",
    peso: "6.0 kg",
    altura: "0.4 m",
    favorito: true,
    deck: "inativo"
},

{
    id: 12,
    nombre: "Jigglypuff",
    tipo: "hada",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png",
    fraqueza: "Aço",
    habilidade: "Canto",
    peso: "5.5 kg",
    altura: "0.5 m",
    favorito: false,
    deck: "inativo"
},

{
    id: 13,
    nombre: "Meowth",
    tipo: "normal",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/52.png",
    fraqueza: "Luta",
    habilidade: "Pickup",
    peso: "4.2 kg",
    altura: "0.4 m",
    favorito: false,
    deck: "inativo"
},

{
    id: 14,
    nombre: "Psyduck",
    tipo: "água",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/54.png",
    fraqueza: "Elétrico",
    habilidade: "Confusão",
    peso: "19.6 kg",
    altura: "0.8 m",
    favorito: true,
    deck: "inativo"
},

{
    id: 15,
    nombre: "Growlithe",
    tipo: "fogo",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/58.png",
    fraqueza: "Água",
    habilidade: "Intimidação",
    peso: "19.0 kg",
    altura: "0.7 m",
    favorito: true,
    deck: "inativo"
},

{
    id: 16,
    nombre: "Machop",
    tipo: "luta",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/66.png",
    fraqueza: "Psíquico",
    habilidade: "Guts",
    peso: "19.5 kg",
    altura: "0.8 m",
    favorito: false,
    deck: "inativo"
},

{
    id: 17,
    nombre: "Geodude",
    tipo: "pedra",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/74.png",
    fraqueza: "Água",
    habilidade: "Cabeça de Pedra",
    peso: "20.0 kg",
    altura: "0.4 m",
    favorito: false,
    deck: "inativo"
},

{
    id: 18,
    nombre: "Gastly",
    tipo: "fantasma",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/92.png",
    fraqueza: "Psíquico",
    habilidade: "Levitação",
    peso: "0.1 kg",
    altura: "1.3 m",
    favorito: true,
    deck: "inativo"
},

{
    id: 19,
    nombre: "Onix",
    tipo: "pedra",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/95.png",
    fraqueza: "Água",
    habilidade: "Cabeça de Pedra",
    peso: "210.0 kg",
    altura: "8.8 m",
    favorito: false,
    deck: "inativo"
},

{
    id: 20,
    nombre: "Eevee",
    tipo: "normal",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png",
    fraqueza: "Luta",
    habilidade: "Fuga",
    peso: "6.5 kg",
    altura: "0.3 m",
    favorito: true,
    deck: "inativo"
},

{
    id: 21,
    nombre: "Snorlax",
    tipo: "normal",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png",
    fraqueza: "Luta",
    habilidade: "Imunidade",
    peso: "460.0 kg",
    altura: "2.1 m",
    favorito: true,
    deck: "inativo"
},

{
    id: 22,
    nombre: "Dragonite",
    tipo: "dragão",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/149.png",
    fraqueza: "Gelo",
    habilidade: "Foco Interior",
    peso: "210.0 kg",
    altura: "2.2 m",
    favorito: true,
    deck: "ativo"
},

{
    id: 23,
    nombre: "Gengar",
    tipo: "fantasma",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png",
    fraqueza: "Psíquico",
    habilidade: "Corpo Amaldiçoado",
    peso: "40.5 kg",
    altura: "1.5 m",
    favorito: false,
    deck: "inativo"
},

{
    id: 24,
    nombre: "Lapras",
    tipo: "água",
    generacion: 1,
    imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/131.png",
    fraqueza: "Elétrico",
    habilidade: "Absorção de Água",
    peso: "220.0 kg",
    altura: "2.5 m",
    favorito: true,
    deck: "ativo"
}

];
