const PokemonChooser = document.getElementById("BuscaPokemon");
const botao = document.getElementById("AchePokemon");
const resultado = document.getElementById("Resultado");

botao.addEventListener("click", function () {
  const pokemon = PokemonChooser.value.toLowerCase();

  buscarPokemon(pokemon);

  PokemonChooser.value = "";
});

async function buscarPokemon(pokemon) {
  try {
    const resposta = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemon}`,
    );

    const dados = await resposta.json();
    console.log(dados);

    if (!resposta.ok) {
      resultado.innerHTML =
        '<p style="color: red;">Pokémon não encontrado!</p>';
      return;
    }

    const altura = dados.height / 10;
    const peso = dados.weight / 10;

    resultado.innerHTML = `
    <div class="pokemon-card">
      <h3>Pokémon Encontrado!</h3>
      <img src="${dados.sprites.front_default}" alt="${dados.name}">
      <p><strong>Nome:</strong> ${dados.name}</p>
      <p><strong>ID:</strong> #${dados.id}</p>
      <p><strong>Altura:</strong> ${altura} m</p>
      <p><strong>Peso:</strong> ${peso} kg</p>
    </div>
`;
  } catch (erro) {
    resultado.innerHTML = '<p style="color: black;">Erro ao buscar Pokémon!</p>';
  }
}