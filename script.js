// List of games for the website
const games = [
    {
        title: "Minecraft",
        genre: "Adventure",
        year: 2011,
        description: "Minecraft is a game where players can explore, build, and create their own worlds."
    },
    {
        title: "Fortnite",
        genre: "Shooter",
        year: 2017,
        description: "Fortnite is an online game where players compete against each other and try to be the last player standing."
    },
    {
        title: "Elden Ring",
        genre: "RPG",
        year: 2022,
        description: "Elden Ring is a fantasy game where players explore a large world and fight different enemies."
    },
    {
        title: "Stardew Valley",
        genre: "Simulation",
        year: 2016,
        description: "Stardew Valley lets players take care of a farm, meet people, and explore a small town."
    },
    {
        title: "Call of Duty",
        genre: "Shooter",
        year: 2003,
        description: "Call of Duty is a first-person shooter series with different campaigns and multiplayer modes."
    },
    {
        title: "The Legend of Zelda",
        genre: "Adventure",
        year: 1986,
        description: "The Legend of Zelda is an adventure series where players explore and solve puzzles."
    },
    {
        title: "Rocket League",
        genre: "Action",
        year: 2015,
        description: "Rocket League is a game that combines soccer with cars that can jump and use rockets."
    },
    {
        title: "Civilization VI",
        genre: "Strategy",
        year: 2016,
        description: "Civilization VI is a strategy game where players build and lead their own civilization."
    },
    {
        title: "Hades",
        genre: "Action",
        year: 2020,
        description: "Hades is an action game where players try to escape from the Underworld."
    }
];

// Get the HTML elements we need
const gameList = document.getElementById("gameList");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const gameCount = document.getElementById("gameCount");
const noResults = document.getElementById("noResults");
const gameDetails = document.getElementById("gameDetails");

// This function displays the games on the page
function showGames(gameArray) {
    gameList.innerHTML = "";

    // Go through each game and create a card
    for (let i = 0; i < gameArray.length; i++) {
        const game = gameArray[i];

        const card = document.createElement("div");
        card.className = "game-card";

        card.innerHTML = `
            <h3>${game.title}</h3>
            <p>Genre: ${game.genre}</p>
            <p>Year: ${game.year}</p>
            <button class="exploreButton" data-title="${game.title}">Explore</button>
        `;

        gameList.appendChild(card);
    }

    // Update the number of games shown
    gameCount.textContent = "Games found: " + gameArray.length;

    if (gameArray.length === 0) {
        noResults.hidden = false;
    } else {
        noResults.hidden = true;
    }
}

// This function searches games by title and genre
function searchGames() {
    const searchText = searchInput.value.toLowerCase();
    const selectedGenre = genreFilter.value;

    const matchingGames = games.filter(function(game) {
        const titleMatches = game.title.toLowerCase().includes(searchText);
        const genreMatches = selectedGenre === "all" || game.genre === selectedGenre;

        return titleMatches && genreMatches;
    });

    showGames(matchingGames);
}

// This function shows information about one game
function showGameDetails(title) {
    let selectedGame = null;

    // Find the game that the user clicked
    for (let i = 0; i < games.length; i++) {
        if (games[i].title === title) {
            selectedGame = games[i];
        }
    }

    if (selectedGame !== null) {
        document.getElementById("detailTitle").textContent = selectedGame.title;
        document.getElementById("detailGenre").textContent = "Genre: " + selectedGame.genre;
        document.getElementById("detailDescription").textContent = selectedGame.description;

        gameDetails.hidden = false;
    }
}

// Search when the button is clicked
document.getElementById("searchButton").addEventListener("click", searchGames);

// Also search when the user changes the genre
genreFilter.addEventListener("change", searchGames);

// Search when the user presses Enter
searchInput.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        searchGames();
    }
});

// Listen for clicks on Explore buttons
gameList.addEventListener("click", function(event) {
    if (event.target.classList.contains("exploreButton")) {
        const gameTitle = event.target.getAttribute("data-title");
        showGameDetails(gameTitle);
    }
});

// Close the game information popup
document.getElementById("closeButton").addEventListener("click", function() {
    gameDetails.hidden = true;
});

// Close popup if the user clicks outside the information box
gameDetails.addEventListener("click", function(event) {
    if (event.target === gameDetails) {
        gameDetails.hidden = true;
    }
});

// Display all games when the website first opens
showGames(games);
