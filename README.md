# Gamehelp

<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>GAMEHELP | Gaming Support</title>

<style>
:root {
  --bg: #080b14;
  --panel: #111827;
  --panel2: #182238;
  --text: #f8fafc;
  --muted: #9ca3af;
  --accent: #8b5cf6;
  --accent2: #06b6d4;
  --border: #28334b;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html { scroll-behavior: smooth; }

body {
  font-family: Arial, sans-serif;
  background: var(--bg);
  color: var(--text);
}

button, input, textarea, select {
  font: inherit;
}

header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(8,11,20,.94);
  backdrop-filter: blur(15px);
  border-bottom: 1px solid var(--border);
  padding: 18px 7%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.logo {
  font-size: 25px;
  font-weight: 900;
  color: var(--accent);
}

nav {
  display: flex;
  gap: 22px;
  flex-wrap: wrap;
}

nav a {
  color: var(--text);
  text-decoration: none;
  font-size: 14px;
}

nav a:hover { color: var(--accent2); }

.hero {
  min-height: 430px;
  padding: 90px 20px;
  text-align: center;
  background:
    radial-gradient(ellipse at center,
    #6d28d955, transparent 65%),
    linear-gradient(135deg,#10182b,#080b14);
}

.hero .tag {
  color: #c4b5fd;
  letter-spacing: 3px;
  font-size: 12px;
}

.hero h1 {
  font-size: clamp(42px,7vw,75px);
  margin: 25px 0;
  font-weight: 900;
}

.hero h1 span { color: #a78bfa; }

.hero p {
  color: var(--muted);
  font-size: 17px;
  line-height: 1.7;
  max-width: 650px;
  margin: auto;
}

.search {
  max-width: 650px;
  margin: 35px auto 0;
  display: flex;
  background: white;
  padding: 7px;
  border-radius: 12px;
}

.search input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  padding: 14px;
  color: #111827;
}

.search button {
  background: var(--accent);
  border: none;
  color: white;
  padding: 13px 22px;
  border-radius: 8px;
  cursor: pointer;
}

.container {
  max-width: 1250px;
  margin: auto;
  padding: 65px 25px;
}

.section-head {
  margin-bottom: 30px;
}

.section-head h2 {
  font-size: 30px;
  margin-bottom: 10px;
}

.section-head p { color: var(--muted); }

.games {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(210px,1fr));
  gap: 20px;
}

.game {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 15px;
  overflow: hidden;
  transition: .3s;
}

.game:hover {
  transform: translateY(-6px);
  border-color: var(--accent);
}

.game-image {
  height: 130px;
  display: grid;
  place-items: center;
  font-size: 55px;
  background: linear-gradient(135deg,#312e81,#164e63);
}

.game-content { padding: 20px; }

.game h3 { margin-bottom: 9px; }

.game p {
  color: var(--muted);
  font-size: 13px;
  margin-bottom: 17px;
}

.small-btn {
  background: var(--accent);
  border: 0;
  color: white;
  padding: 10px 15px;
  border-radius: 8px;
  cursor: pointer;
}

.small-btn:hover { background: #7c3aed; }

.guides {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(240px,1fr));
  gap: 20px;
}

.guide {
  background: var(--panel);
  border: 1px solid var(--border);
  padding: 25px;
  border-radius: 14px;
}

.guide .icon {
  font-size: 35px;
  margin-bottom: 15px;
}

.guide h3 { margin-bottom: 10px; }

.guide p {
  color: var(--muted);
  line-height: 1.6;
  font-size: 14px;
}

.ask-box {
  background: linear-gradient(135deg,#211c46,#102b40);
  padding: 35px;
  border-radius: 18px;
  border: 1px solid var(--border);
}

.ask-box h2 { margin-bottom: 12px; }

.ask-box p {
  color: #cbd5e1;
  margin-bottom: 22px;
}

.ask-box input,
.ask-box textarea,
.ask-box select {
  width: 100%;
  padding: 14px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: #101729;
  color: white;
  margin-bottom: 13px;
}

.ask-box textarea {
  min-height: 120px;
  resize: vertical;
}

.ask-box button {
  background: var(--accent);
  color: white;
  border: none;
  padding: 14px 23px;
  border-radius: 9px;
  cursor: pointer;
}

.question {
  background: var(--panel);
  border: 1px solid var(--border);
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 12px;
}

.question p {
  color: var(--muted);
  margin-top: 8px;
}

footer {
  text-align: center;
  padding: 35px;
  background: #05070d;
  color: var(--muted);
  border-top: 1px solid var(--border);
}

.hidden { display: none !important; }

@media(max-width:650px) {
  header {
    flex-direction: column;
  }

  nav { justify-content: center; }

  .hero { padding: 70px 18px; }

  .search { flex-direction: column; gap: 7px; }

  .search button { width: 100%; }

  .container { padding: 45px 18px; }
}
</style>
</head>

<body>

<header>
  <div class="logo">🎮 GAMEHELP</div>

  <nav>
    <a href="#home">Start</a>
    <a href="#games">Spiele</a>
    <a href="#guides">Guides</a>
    <a href="#fragen">Fragen</a>
  </nav>
</header>

<main>

<!-- STARTSEITE -->

<section class="hero" id="home">
  <div class="tag">YOUR ULTIMATE GAMING SUPPORT</div>

  <h1>Dein Spiel.<br>
  <span>Unsere Hilfe.</span></h1>

  <p>
    Egal welches Spiel du spielst:
    Finde Tipps, Strategien, Lösungen und
    Antworten auf deine Gaming-Fragen.
  </p>

  <div class="search">
    <input id="searchInput"
      type="search"
      placeholder="Suche ein Spiel...">

    <button onclick="searchGames()">Suchen</button>
  </div>
</section>

<!-- SPIELE -->

<section class="container" id="games">

  <div class="section-head">
    <h2>🔥 Beliebte Spiele</h2>
    <p>Wähle ein Spiel und entdecke die verfügbaren Informationen.</p>
  </div>

  <div class="games" id="gameList">

    <article class="game" data-name="minecraft">
      <div class="game-image">⛏️</div>
      <div class="game-content">
        <h3>Minecraft</h3>
        <p>Crafting, Survival, Redstone und Bauideen.</p>
        <button class="small-btn" onclick="openGame('Minecraft')">Hilfe ansehen</button>
      </div>
    </article>

    <article class="game" data-name="fortnite">
      <div class="game-image">🔫</div>
      <div class="game-content">
        <h3>Fortnite</h3>
        <p>Strategien, Einstellungen und Spieltipps.</p>
        <button class="small-btn" onclick="openGame('Fortnite')">Hilfe ansehen</button>
      </div>
    </article>

    <article class="game" data-name="gta 5">
      <div class="game-image">🚗</div>
      <div class="game-content">
        <h3>GTA 5</h3>
        <p>Missionen, Fahrzeuge und Spielwelt.</p>
        <button class="small-btn" onclick="openGame('GTA 5')">Hilfe ansehen</button>
      </div>
    </article>

    <article class="game" data-name="roblox">
      <div class="game-image">🧱</div>
      <div class="game-content">
        <h3>Roblox</h3>
        <p>Spielmodi, Tipps und Entwicklung.</p>
        <button class="small-btn" onclick="openGame('Roblox')">Hilfe ansehen</button>
      </div>
    </article>

    <article class="game" data-name="valorant">
      <div class="game-image">🎯</div>
      <div class="game-content">
        <h3>Valorant</h3>
        <p>Agenten, Taktiken und Einstellungen.</p>
        <button class="small-btn" onclick="openGame('Valorant')">Hilfe ansehen</button>
      </div>
    </article>

    <article class="game" data-name="rocket league">
      <div class="game-image">⚽</div>
      <div class="game-content">
        <h3>Rocket League</h3>
        <p>Mechaniken, Training und Strategien.</p>
        <button class="small-btn" onclick="openGame('Rocket League')">Hilfe ansehen</button>
      </div>
    </article>

  </div>

  <p id="noResults" class="hidden"
    style="margin-top:20px;color:#fca5a5">
    Keine passenden Spiele gefunden.
  </p>

</section>

<!-- GUIDES -->

<section class="container" id="guides">

  <div class="section-head">
    <h2>📚 Gaming-Hilfe</h2>
    <p>Finde Unterstützung für deine nächsten Gaming-Abenteuer.</p>
  </div>

  <div class="guides">

    <div class="guide">
      <div class="icon">⚔️</div>
      <h3>Strategien</h3>
      <p>Entdecke Taktiken und Tipps für schwierige Spielsituationen.</p>
    </div>

    <div class="guide">
      <div class="icon">🏆</div>
      <h3>Missionen</h3>
      <p>Finde Hilfestellungen für Quests, Aufgaben und Herausforderungen.</p>
    </div>

    <div class="guide">
      <div class="icon">🛠️</div>
      <h3>Builds & Einstellungen</h3>
      <p>Informiere dich über Ausrüstung, Fähigkeiten und Einstellungen.</p>
    </div>

    <div class="guide">
      <div class="icon">💡</div>
      <h3>Anfänger-Tipps</h3>
      <p>Lerne die Grundlagen neuer Spiele und verbessere dein Wissen.</p>
    </div>

  </div>
</section>

<!-- FRAGEN -->

<section class="container" id="fragen">

  <div class="ask-box">
    <h2>💬 Stelle deine Gaming-Frage</h2>

    <p>
      Welches Problem hast du in deinem Spiel?
      Beschreibe es hier.
    </p>

    <form id="questionForm">

      <input id="playerGame"
        placeholder="Welches Spiel? (z.B. Minecraft)"
        required>

      <input id="playerTitle"
        placeholder="Titel deiner Frage"
        required>

      <textarea id="playerQuestion"
        placeholder="Beschreibe dein Problem..."
        required></textarea>

      <button type="submit">Frage veröffentlichen</button>

    </form>
  </div>

  <div style="margin-top:35px">
    <h2 style="margin-bottom:20px">🗨️ Community-Fragen</h2>
    <div id="questionList">
      <div class="question">
        <strong>Minecraft – Anfänger</strong>
        <p>Welche Tipps habt ihr für den Survival-Modus?</p>
      </div>
      <div class="question">
        <strong>Fortnite – Einstellungen</strong>
        <p>Welche Einstellungen sollte man ausprobieren?</p>
      </div>
    </div>
  </div>

</section>

</main>

<footer>
  <div class="logo">🎮 GAMEHELP</div>
  <p style="margin-top:12px">
    Deine Gaming-Hilfe an einem Ort.
  </p>
  <p style="margin-top:15px;font-size:12px">
    © 2026 GAMEHELP. Ein unabhängiges Community-Projekt.
  </p>
</footer>

<script>

// SPIELE SUCHEN

function searchGames() {
  const value = document.getElementById("searchInput")
    .value.toLowerCase().trim();

  const games = document.querySelectorAll(".game");
  let found = 0;

  games.forEach(game => {
    const matches = game.dataset.name.includes(value);
    game.classList.toggle("hidden", !matches);
    if(matches) found++;
  });

  document.getElementById("noResults")
    .classList.toggle("hidden", found !== 0);

  document.getElementById("games")
    .scrollIntoView({behavior:"smooth"});
}

document.getElementById("searchInput")
  .addEventListener("keydown", function(event) {
    if(event.key === "Enter") searchGames();
  });

// SPIEL ÖFFNEN

function openGame(name) {
  const params = new URLSearchParams({game:name});
  window.location.href = "game.html?" + params.toString();
}

// FRAGE VERÖFFENTLICHEN

document.getElementById("questionForm")
  .addEventListener("submit", function(event) {

    event.preventDefault();

    const game = document.getElementById("playerGame").value.trim();
    const title = document.getElementById("playerTitle").value.trim();
    const question = document.getElementById("playerQuestion").value.trim();

    if(!game || !title || !question) return;

    const card = document.createElement("div");
    card.className = "question";

    const heading = document.createElement("strong");
    heading.textContent = game + " – " + title;

    const paragraph = document.createElement("p");
    paragraph.textContent = question;

    card.append(heading, paragraph);

    document.getElementById("questionList").prepend(card);

    this.reset();

    alert("Deine Frage wurde auf dieser Seite hinzugefügt!");
  });

</script>

</body>
</html>
