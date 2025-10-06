const characterList = document.getElementById('character-list');
const loadMoreButton = document.getElementById('load-more');

let currentPage = 1;
const apiUrl = 'https://rickandmortyapi.com/api/character';

async function loadCharacters(page) {
    try {
        const response = await fetch(`${apiUrl}?page=${page}`);
        const data = await response.json();

        data.results.forEach(character => {
            const card = document.createElement('div');
            card.classList.add('character-card');

            card.innerHTML = `
                <img src="${character.image}" alt="${character.name}">
                <h2>${character.name}</h2>
                <p><strong>Status:</strong> ${character.status}</p>
                <p><strong>Espécie:</strong> ${character.species}</p>
            `;

            characterList.appendChild(card);
        });

        // Se não houver próxima página, desativa o botão
        if (!data.info.next) {
            loadMoreButton.disabled = true;
            loadMoreButton.textContent = 'Todos os personagens carregados';
            loadMoreButton.style.backgroundColor = '#999';
        }
    } catch (error) {
        console.error('Erro ao carregar personagens:', error);
    }
}

// Evento do botão "Carregar Mais"
loadMoreButton.addEventListener('click', () => {
    currentPage++;
    loadCharacters(currentPage);
});

// Carrega a primeira página automaticamente ao iniciar
loadCharacters(currentPage);
