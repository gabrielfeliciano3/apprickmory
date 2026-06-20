const charImage = document.getElementById('char-image');
const charName = document.getElementById('char-name');
const charStatus = document.getElementById('char-status');
const charSpecies = document.getElementById('char-species');
const btn = document.getElementById('next-btn');


const tradução = {
    status: {
        "Alive": "Vivo",
        "Dead": "Morto",
        "unknown": "Desconhecido"
    },
    especie: {
        "Human": "Humano",
        "Alien": "Alienígena",
        "Humanoid": "Humanoide",
        "Poopybutthole": "Poopybutthole",
        "Mythological Creature": "Criatura Mitológica",
        "Animal": "Animal",
        "Robot": "Robô",
        "Cronenberg": "Cronenberg",
        "Disease": "Doença",
        "unknown": "Desconhecido"
    }
};

async function getCharacter() {
    const randomId = Math.floor(Math.random() * 826) + 1;
    
    try {
        const response = await fetch(`https://rickandmortyapi.com/api/character/${randomId}`);
        const data = await response.json();

        
        charImage.src = data.image;
        charName.innerText = data.name;
        charStatus.innerText = tradução.status[data.status] || data.status;
        charSpecies.innerText = tradução.especie[data.species] || data.species;

    } catch (error) {
        console.error("Erro ao buscar personagem:", error);
    }
}


btn.addEventListener('click', getCharacter);


getCharacter();