// Gaming Hub - game library and page interactions

// Array of game objects. Each object stores the information shown on a game card.
const games = [
  { title: "Cyberpunk 2077", genre: "RPG", year: "2020", platform: "PC, PlayStation, Xbox", symbol: "2077", colors: "linear-gradient(135deg,#f0a42b,#9d3150 55%,#20243c)", description: "Explore Night City, a huge futuristic city full of characters, choices, and stories. Create your own character and shape your journey through this open-world role-playing game." },
  { title: "Elden Ring", genre: "Action", year: "2022", platform: "PC, PlayStation, Xbox", symbol: "✧", colors: "linear-gradient(135deg,#c5a45d,#52654c 55%,#182c31)", description: "Travel across the Lands Between in a fantasy action role-playing adventure. Explore mysterious places, face challenging enemies, and uncover the world’s secrets." },
  { title: "Baldur's Gate 3", genre: "RPG", year: "2023", platform: "PC, PlayStation, Xbox", symbol: "BG3", colors: "linear-gradient(135deg,#d17a43,#663b55 55%,#211e38)", description: "Build a party of adventurers and make choices that shape an expansive fantasy story. Your decisions can change the people you meet and the path your adventure takes." },
  { title: "Stardew Valley", genre: "Simulation", year: "2016", platform: "PC, Switch, PlayStation, Xbox", symbol: "✿", colors: "linear-gradient(135deg,#8fbd61,#397b78 55%,#244d5d)", description: "Leave the busy city behind and build a new life on your own farm. Grow crops, meet the local community, explore caves, and make the valley your home." },
  { title: "The Witcher 3", genre: "Adventure", year: "2015", platform: "PC, PlayStation, Xbox, Switch", symbol: "⚔", colors: "linear-gradient(135deg,#a9a28a,#53636c 55%,#222d3b)", description: "Play as Geralt of Rivia, a monster hunter searching for someone important to him. Explore a detailed fantasy world filled with quests, characters, and difficult choices." },
  { title: "Apex Legends", genre: "Shooter", year: "2019", platform: "PC, PlayStation, Xbox, Switch", symbol: "APEX", colors: "linear-gradient(135deg,#d94b39,#75344d 55%,#242b45)", description: "Choose a Legend with unique abilities and team up with other players in a fast-paced hero shooter. Work together, use your skills, and compete to be the last squad standing." },
  { title: "Portal 2", genre: "Adventure", year: "2011", platform: "PC, PlayStation, Xbox", symbol: "◉", colors: "linear-gradient(135deg,#79c3d1,#53738e 55%,#25364d)", description: "Solve creative puzzles using a portal device that connects two points in space. Experiment with physics, explore test chambers, and enjoy a story full of humor." },
  { title: "Hades", genre: "Action", year: "2020", platform: "PC, Switch, PlayStation, Xbox", symbol: "♜", colors: "linear-gradient(135deg,#e18a3e,#a63e47 55%,#34243d)", description: "Fight your way out of the Underworld as Zagreus, the son of Hades. Each attempt brings new challenges, abilities, and story moments." },
  { title: "Civilization VI", genre: "Strategy", year: "2016", platform: "PC, Switch, PlayStation, Xbox", symbol: "VI", colors: "linear-gradient(135deg,#d5ad62,#648a7a 55%,#30445b)", description: "Lead a civilization from the ancient era into the future. Build cities, research technology, explore the map, and compete with other leaders." },
  { title: "Minecraft", genre: "Adventure", year: "2011", platform: "PC, PlayStation, Xbox, Switch, Mobile", symbol: "▦", colors: "linear-gradient(135deg,#80b85b,#467e59 55%,#334e61)", description: "Explore a world made of blocks where you can build, craft, and create almost anything. Play at your own pace in survival or creative mode." },
  { title: "Overwatch 2", genre: "Shooter", year: "2022", platform: "PC, PlayStation, Xbox, Switch", symbol: "O2", colors: "linear-gradient(135deg,#e6a64d,#578ba6 55%,#303b58)", description: "Join a team-based shooter featuring a roster of heroes with different roles and abilities. Coordinate with teammates and work together to complete objectives." },
  { title: "Rocket League", genre: "Action", year: "2015", platform: "PC, PlayStation, Xbox, Switch", symbol: "RL", colors: "linear-gradient(135deg,#54b6d1,#315f9a 55%,#202b50)", description: "Drive rocket-powered cars and compete in a high-energy game that mixes soccer with vehicle stunts. Practice your moves and play solo or with a team." }
];

// Store references to the page elements so we can update them with JavaScript.
const gameGrid = document.querySelector("#game-grid");
const searchInput = document.querySelector("#search-input");
const genreFilter = document.querySelector("#genre-filter");
const gameCount = document.querySelector("#game-count");
const emptyState = document.querySelector("#empty-state");
const modal = document.querySelector("#game-modal");

// Return the games that match the current search text and selected genre.
function getFilteredGames() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedGenre = genreFilter.value;

  return games.filter(function (game) {
    const matchesTitle = game.title.toLowerCase().includes(searchText);
    const matchesGenre = selectedGenre === "all" || game.genre === selectedGenre;
    return matchesTitle && matchesGenre;
  });
}

// Create one game card and return its HTML.
function createGameCard(game, index) {
  return `
    <article class="game-card">
      <div class="game-art" style="--art-bg: ${game.colors}">
        <span class="art-symbol" aria-hidden="true">${game.symbol}</span>
        <span class="art-label">GAMING HUB / ${String(index + 1).padStart(2, "0")}</span>
      </div>
      <div class="game-info">
        <div class="game-meta">
          <span class="genre-tag">${game.genre}</span>
          <span>${game.year}</span>
        </div>
        <h3>${game.title}</h3>
        <button class="explore-button" type="button" data-title="${game.title}">
          Explore game <span aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  `;
}

// Display the matching games on the page. This function updates the DOM.
function displayGames() {
  const filteredGames = getFilteredGames();
  gameGrid.innerHTML = filteredGames.map(createGameCard).join("");
  gameCount.textContent = filteredGames.length;
  emptyState.hidden = filteredGames.length !== 0;
}

// Show more information about the selected game in the details window.
function openGameDetails(gameTitle) {
  const selectedGame = games.find(function (game) {
    return game.title === gameTitle;
  });

  // Only open the details window if the selected game exists in the array.
  if (selectedGame) {
    document.querySelector("#modal-title").textContent = selectedGame.title;
    document.querySelector("#modal-description").textContent = selectedGame.description;
    document.querySelector("#modal-genre").textContent = selectedGame.genre.toUpperCase() + " / GAME DETAILS";
    document.querySelector("#modal-genre-detail").textContent = selectedGame.genre;
    document.querySelector("#modal-platform").textContent = selectedGame.platform;
    document.querySelector("#modal-art").style.setProperty("--art-bg", selectedGame.colors);
    modal.hidden = false;
    document.querySelector("#modal-close").focus();
  }
}

// Close the game details window.
function closeGameDetails() {
  modal.hidden = true;
}

// Reset both search and genre filters.
function resetFilters() {
  searchInput.value = "";
  genreFilter.value = "all";
  updateSelectedChip("all");
  displayGames();
}

// Keep the quick-filter buttons visually in sync with the selected genre.
function updateSelectedChip(genre) {
  document.querySelectorAll(".category-chip").forEach(function (chip) {
    chip.classList.toggle("selected", chip.dataset.genre === genre);
  });
}

// Event listeners make the search, filters, and buttons interactive.
searchInput.addEventListener("input", displayGames);
genreFilter.addEventListener("change", function () {
  updateSelectedChip(genreFilter.value);
  displayGames();
});

document.querySelectorAll(".category-chip").forEach(function (chip) {
  chip.addEventListener("click", function () {
    genreFilter.value = chip.dataset.genre;
    updateSelectedChip(chip.dataset.genre);
    displayGames();
  });
});

// Use event delegation so Explore buttons continue working after cards are re-rendered.
gameGrid.addEventListener("click", function (event) {
  const exploreButton = event.target.closest(".explore-button");
  if (exploreButton) {
    openGameDetails(exploreButton.dataset.title);
  }
});

document.querySelector("#modal-close").addEventListener("click", closeGameDetails);
document.querySelector("#modal-done").addEventListener("click", closeGameDetails);
document.querySelector("#reset-filters").addEventListener("click", resetFilters);

// Close the details window when the user clicks outside the modal or presses Escape.
modal.addEventListener("click", function (event) {
  if (event.target === modal) closeGameDetails();
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !modal.hidden) closeGameDetails();
});

// Show the full game collection when the page first loads.
displayGames();
