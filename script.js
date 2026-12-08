const btnBuscar = document.getElementById("btnpesquisar");
const btnLimpar = document.getElementById("btnlimpar");
const resultado = document.getElementById("resultado");

// Chave da OMDb API (podes criar a tua grátis em omdbapi.com)
const API_KEY = "trilogy";

btnBuscar.addEventListener("click", event => {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const ano = document.getElementById("ano").value.trim();
    const enredo = document.getElementById("enredo").value;
    const generoEscolhido = document.getElementById("genero").value;

    if (titulo === "") {
        alert("Digite o título do filme!");
        return;
    }

    let url = `https://www.omdbapi.com/?t=${encodeURIComponent(titulo)}&plot=${enredo}&apikey=${API_KEY}`;

    if (ano !== "") {
        url += `&y=${ano}`;
    }

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.Response === "False") {
                resultado.innerHTML = "<p>Filme não encontrado! (Dica: tente o nome original em inglês, ex: SpongeBob, Matrix, Avatar)</p>";
                return;
            }

            if (generoEscolhido !== "" && !data.Genre.includes(generoEscolhido)) {
                resultado.innerHTML = `<p>Filme encontrado, mas o género é diferente: <strong>${data.Genre}</strong></p>`;
                return;
            }

            mostrarFilme(data);
        })
        .catch(erro => {
            console.error(erro);
            alert("Erro ao procurar o filme.");
        });
});

function mostrarFilme(filme) {
    resultado.innerHTML = `
        <h2>${filme.Title} (${filme.Year})</h2>
        <p><strong>Gênero:</strong> ${filme.Genre}</p>
        <p><strong>Diretor:</strong> ${filme.Diretor}</p>
        <p><strong>Enredo:</strong> ${filme.Plot}</p>
        ${filme.Poster !== "N/A" ? `<img src="${filme.Poster}" alt="Capa do filme" width="150">` : ""}
    `;
}

btnLimpar.addEventListener("click", event => {
    event.preventDefault();
    document.getElementById("titulo").value = "";
    document.getElementById("ano").value = "";
    document.getElementById("enredo").selectedIndex = 0;
    document.getElementById("genero").selectedIndex = 0;
    resultado.innerHTML = "";
});