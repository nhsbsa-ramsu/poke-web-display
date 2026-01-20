const input = document.getElementById("pokemonInput");
const select = document.getElementById("pokemonSelect");
const button = document.getElementById("loadBtn");
const status = document.getElementById("status");
const container = document.getElementById("pokemonContainer");

async function loadPokemon(name) {
    status.textContent = "Loading...";
    container.innerHTML = "";

    try {
        const res = await fetch(`/pokemon/${name.toLowerCase()}`);
        if (!res.ok) throw new Error();
        const pokemon = await res.json();

        container.innerHTML = `
      <h2>${pokemon.name}</h2>
      <img src="${pokemon.sprites.front_default}" />
      <p>Height: ${pokemon.height}</p>
      <p>Weight: ${pokemon.weight}</p>
    `;
    } catch {
        container.innerHTML = "<p>Pokémon not found</p>";
    } finally {
        status.textContent = "";
    }
}

button.addEventListener("click", () => {
    const name = input.value || select.value;
    if (name) loadPokemon(name);
});
