const pokemons = [
  { id: 1, name: "Bulbasaur", type: "Grass" },
  { id: 4, name: "Charmander", type: "Fire" },
  { id: 7, name: "Squirtle", type: "Water" },
  { id: 25, name: "Pikachu", type: "Electric" },
];

const wrapper = document.getElementById("card-wrapper");
const addBtn = document.getElementById("add-btn");

function createCard(pokemon){
    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`;
    img.alt = pokemon.name;

    const name = document.createElement("h2");
    name.textContent = pokemon.name;

    const type = document.createElement("p");
    type.textContent = `Type: ${pokemon.type}`;

    card.addEventListener("click",() => {
        alert(`You clicked on ${pokemon.name}`);

    })
    card.append(img,name,type);
    wrapper.appendChild(card);
}

for(let i=0; i<pokemons.length; i++){
    createCard(pokemons[i]);
}

addBtn.addEventListener("click", () => {
  const random = pokemons[Math.floor(Math.random() * pokemons.length)];
  createCard(random);
});