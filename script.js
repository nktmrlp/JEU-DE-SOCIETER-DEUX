
const games = [
{name:"Dixit",category:"Ambiance",emoji:"🖼️",description:"Un jeu d'imagination et d'illustrations.",players_min:3,players_max:6,duration:30,age:8,mechanic:"Imagination"},
{name:"Catan",category:"Stratégie",emoji:"🏝️",description:"Construis des colonies et échange des ressources.",players_min:3,players_max:4,duration:75,age:10,mechanic:"Gestion de ressources"},
{name:"Skyjo",category:"Famille",emoji:"🃏",description:"Termine avec le moins de points possible.",players_min:2,players_max:8,duration:30,age:8,mechanic:"Cartes"},
{name:"Pandemic",category:"Coopératif",emoji:"🌍",description:"Travaillez ensemble pour trouver les remèdes.",players_min:2,players_max:4,duration:45,age:8,mechanic:"Coopération"},
{name:"Dobble",category:"Ambiance",emoji:"👀",description:"Trouve le symbole identique avant les autres.",players_min:2,players_max:8,duration:15,age:6,mechanic:"Observation"},
{name:"Azul",category:"Stratégie",emoji:"🟦",description:"Compose des motifs avec des tuiles.",players_min:2,players_max:4,duration:40,age:8,mechanic:"Placement"},
{name:"7 Wonders",category:"Stratégie",emoji:"🏛️",description:"Développe une civilisation.",players_min:2,players_max:7,duration:30,age:10,mechanic:"Draft"},
{name:"Time's Up!",category:"Ambiance",emoji:"⏱️",description:"Fais deviner des personnalités.",players_min:4,players_max:12,duration:40,age:12,mechanic:"Mime"},
{name:"Carcassonne",category:"Stratégie",emoji:"🏰",description:"Construis un paysage médiéval.",players_min:2,players_max:5,duration:35,age:7,mechanic:"Placement"},
{name:"Codenames",category:"Ambiance",emoji:"🕵️",description:"Retrouve les mots grâce aux indices.",players_min:4,players_max:8,duration:15,age:14,mechanic:"Association d'idées"},
{name:"The Mind",category:"Coopératif",emoji:"🧠",description:"Synchronisez vos cartes.",players_min:2,players_max:4,duration:20,age:8,mechanic:"Synchronisation"},
{name:"Les Aventuriers du Rail",category:"Famille",emoji:"🚂",description:"Construis des lignes de chemin de fer.",players_min:2,players_max:5,duration:45,age:8,mechanic:"Réseau"},
{name:"Uno",category:"Cartes",emoji:"🔴",description:"Débarrasse-toi de tes cartes avant les autres.",players_min:2,players_max:10,duration:20,age:7,mechanic:"Cartes"},
{name:"Jungle Speed",category:"Ambiance",emoji:"🌴",description:"Sois le plus rapide à repérer les symboles.",players_min:2,players_max:10,duration:15,age:7,mechanic:"Réflexes"},
{name:"Cluedo",category:"Famille",emoji:"🔍",description:"Résous une enquête et découvre le mystère.",players_min:2,players_max:6,duration:45,age:8,mechanic:"Déduction"},
{name:"Risk",category:"Stratégie",emoji:"🌎",description:"Développe ton territoire et planifie tes stratégies.",players_min:2,players_max:6,duration:90,age:10,mechanic:"Contrôle de territoire"},
{name:"6 qui prend !",category:"Cartes",emoji:"🐮",description:"Évite de récupérer des cartes pénalités.",players_min:2,players_max:10,duration:30,age:8,mechanic:"Cartes"},
{name:"Mysterium",category:"Coopératif",emoji:"👻",description:"Résous un mystère grâce à des visions.",players_min:2,players_max:7,duration:45,age:10,mechanic:"Déduction"},
{name:"Blanc-Manger Coco",category:"Ambiance",emoji:"😂",description:"Complète des phrases avec humour.",players_min:3,players_max:10,duration:30,age:16,mechanic:"Association"},
{name:"Patchwork",category:"Stratégie",emoji:"🧵",description:"Compose un patchwork en optimisant tes pièces.",players_min:2,players_max:2,duration:30,age:8,mechanic:"Placement"}
];

let category = "Tous";

const container = document.getElementById("games");
const search = document.getElementById("search");
const sort = document.getElementById("sort");

function renderGames() {
  const query = search.value.toLowerCase();

  let filtered = games.filter(game => {
    return (
      (category === "Tous" || game.category === category) &&
      (game.name.toLowerCase().includes(query) ||
       game.category.toLowerCase().includes(query) ||
       game.mechanic.toLowerCase().includes(query) ||
       game.description.toLowerCase().includes(query))
    );
  });

  if (sort.value === "name") {
    filtered.sort((a,b) => a.name.localeCompare(b.name));
  }

  if (sort.value === "duration") {
    filtered.sort((a,b) => a.duration - b.duration);
  }

  if (sort.value === "players") {
    filtered.sort((a,b) => a.players_max - b.players_max);
  }

  container.replaceChildren();

  document.getElementById("totalGames").textContent = games.length;
  document.getElementById("results").textContent =
    filtered.length + " jeu(x) trouvé(s)";

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "Aucun jeu trouvé.";
    container.appendChild(empty);
    return;
  }

  filtered.forEach(game => {
    const card = document.createElement("article");
    card.className = "game-card";
    card.tabIndex = 0;

    const emoji = document.createElement("div");
    emoji.className = "game-emoji";
    emoji.textContent = game.emoji;

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = game.category;

    const title = document.createElement("h3");
    title.textContent = game.name;

    const description = document.createElement("p");
    description.textContent = game.description;

    const meta = document.createElement("div");
    meta.className = "game-meta";
    meta.textContent =
      `👥 ${game.players_min}–${game.players_max} joueurs · ⏱ ${game.duration} min`;

    card.append(emoji, tag, title, description, meta);
    card.addEventListener("click", () => openGame(game));

    card.addEventListener("keydown", event => {
      if (event.key === "Enter") openGame(game);
    });

    container.appendChild(card);
  });
}

function openGame(game) {
  document.getElementById("modalEmoji").textContent = game.emoji;
  document.getElementById("modalCategory").textContent = game.category;
  document.getElementById("modalTitle").textContent = game.name;
  document.getElementById("modalDescription").textContent = game.description;

  document.getElementById("modalPlayers").textContent =
    `${game.players_min} à ${game.players_max}`;

  document.getElementById("modalDuration").textContent =
    `${game.duration} minutes`;

  document.getElementById("modalAge").textContent =
    `${game.age} ans et +`;

  document.getElementById("modalMechanic").textContent = game.mechanic;

  document.getElementById("modal").classList.add("show");
}

document.querySelectorAll(".filters button").forEach(button => {
  button.addEventListener("click", () => {
    category = button.dataset.category;

    document.querySelectorAll(".filters button").forEach(b =>
      b.classList.remove("active")
    );

    button.classList.add("active");
    renderGames();
  });
});

search.addEventListener("input", renderGames);
sort.addEventListener("change", renderGames);

document.getElementById("closeModal").onclick = () => {
  document.getElementById("modal").classList.remove("show");
};

document.getElementById("modal").addEventListener("click", event => {
  if (event.target.id === "modal") {
    event.currentTarget.classList.remove("show");
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    document.getElementById("modal").classList.remove("show");
  }
});

document.getElementById("themeBtn").onclick = () => {
  document.body.classList.toggle("light");
};

renderGames();
