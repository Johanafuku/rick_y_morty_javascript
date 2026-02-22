
const container = document.getElementById("charactersContainer");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const loadMoreBtn = document.getElementById("loadMoreBtn");

const modal = document.getElementById("characterModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

let currentPage = 1; // Para paginación
let currentName = "";
let currentStatus = "";

// Función para obtener personajes
async function fetchCharacters(page = 1) {
    try {
        container.innerHTML = "Cargando...";

        const params = new URLSearchParams({
            page: page,
            name: currentName,
            status: currentStatus
        });

        const url = `https://rickandmortyapi.com/api/character?${params}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Error al obtener datos");
        }

        const data = await response.json();

        displayCharacters(data.results, page > 1);

    } catch (error) {
        container.innerHTML = "Sin coincidencias.";
        console.error(error);
    }
}

function displayCharacters(characters, append = false) {
    
    if (!append) {
        container.innerHTML = "";
    }

    characters.forEach(character => {

        const card = document.createElement("div");
        card.classList.add("character-card");

        card.innerHTML = `
            <img src="${character.image}" alt="${character.name}">
            <h3>${character.name}</h3>
            <p>Status: ${character.status}</p>
            <p>Species: ${character.species}</p>
        `;

        card.addEventListener('click', ()=> {
            showCharacterDetail(character);
        });

        container.appendChild(card);
    });
}

function showCharacterDetail(character) {

    modalBody.innerHTML = `
        <h2>${character.name}</h2>
        <img src="${character.image}" alt="${character.name}">
        <p><strong>Status:</strong> ${character.status}</p>
        <p><strong>Species:</strong> ${character.species}</p>
        <p><strong>Gender:</strong> ${character.gender}</p>
        <p><strong>Origin:</strong> ${character.origin.name}</p>
        <p><strong>Location:</strong> ${character.location.name}</p>
        <p><strong>Episodios:</strong> ${character.episode.length}</p>
    `;

    modal.classList.remove("hidden");
}

closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
});

searchInput.addEventListener("input", (e) => {
    currentName = e.target.value.trim();
    currentPage = 1;
    fetchCharacters(currentPage);
});

statusFilter.addEventListener("change", (e) => {
    currentStatus = e.target.value;
    currentPage = 1;
    fetchCharacters(currentPage);
});

loadMoreBtn.addEventListener("click", () => {
    currentPage++;
    fetchCharacters(currentPage);
});