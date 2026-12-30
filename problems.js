// Hilfe zu einzelnen Problemen.
// words: Suchbegriffe (auch gegen die Tipps des Spiels geprüft)

const PROBLEMS = [
  { label: "Anfänger", words: ["anfäng", "einstieg", "anfang", "start", "neu", "lern", "zuerst", "früh"],
    steps: ["Spiele zuerst das Tutorial oder eine leichte Runde.", "Lerne eine Sache nach der anderen."] },
  { label: "Gegner & Bosse", words: ["boss", "gegner", "kampf", "kämpf", "sterbe", "schwer", "verlier", "angriff", "monster"],
    steps: ["Beobachte erst die Angriffsmuster.", "Verbessere Ausrüstung oder Fähigkeiten und versuche es erneut.", "Probiere eine andere Waffe, Figur oder Taktik."] },
  { label: "Steuerung", words: ["steuerung", "taste", "maus", "controller", "zielen", "empfindlich", "kamera", "einstellung"],
    steps: ["Prüfe in den Einstellungen die Tastenbelegung.", "Ändere die Empfindlichkeit in kleinen Schritten.", "Übe im Trainingsbereich, falls es einen gibt."] },
  { label: "Geld & Ressourcen", words: ["geld", "gold", "münz", "ressource", "rohstoff", "material", "sammel", "beute", "munition"],
    steps: ["Erledige Aufgaben und Nebenziele.", "Gib Seltenes erst aus, wenn du weißt, was du brauchst."] },
  { label: "Ruckeln & Lag", words: ["ruckel", "lag", "fps", "langsam", "ping", "internet", "verbindung"],
    steps: ["Senke Grafikeinstellungen und Auflösung.", "Schließe andere Programme und Downloads.", "Bei hohem Ping: LAN-Kabel nutzen und einen nahen Server wählen."] },
  { label: "Absturz & Fehler", words: ["absturz", "stürzt", "crash", "fehler", "startet nicht", "schwarz", "bug", "hängt"],
    steps: ["Starte Spiel und Gerät neu.", "Aktualisiere Spiel, System und Grafiktreiber.", "Prüfe am PC die Spieldateien im Launcher."], technical: true }
];

function findProblem(text) {
  const value = text.toLowerCase();
  // Technische Probleme zuerst, damit "Spiel startet nicht" nicht bei "Anfänger" landet
  const ordered = [...PROBLEMS].reverse();
  return ordered.find(problem =>
    value.includes(problem.label.toLowerCase()) ||
    problem.words.some(word => new RegExp("(^|[^a-zäöüß])" + word).test(value)));
}

function setupProblemHelp(game) {
  const input = document.getElementById("problemInput");
  const chips = document.getElementById("chips");

  function show(text) {
    const problem = findProblem(text);
    // Passende Tipps des Spiels: nach Thema oder nach längeren Wörtern der Frage
    const words = text.toLowerCase().split(/[^a-zäöüß0-9]+/).filter(word => word.length > 3);
    if (problem && !problem.technical) words.push(...problem.words);
    const own = game.tips.filter(tip =>
      words.some(word => tip.toLowerCase().includes(word)));
    const lines = [...own, ...(problem ? problem.steps : [])];
    if (!lines.length) lines.push("Dazu gibt es hier noch keinen Tipp. Nutze die Suche unten.");

    document.getElementById("answerList").replaceChildren(...lines.map(line => {
      const item = document.createElement("li");
      item.textContent = line;
      return item;
    }));

    const query = encodeURIComponent(game.name + " " + text + " Hilfe");
    document.getElementById("webLink").href = "https://www.google.com/search?q=" + query;
    document.getElementById("videoLink").href = "https://www.youtube.com/results?search_query=" + query;
    document.getElementById("answer").classList.remove("hidden");

    chips.querySelectorAll("button").forEach(button =>
      button.setAttribute("aria-pressed", String(button.textContent === text)));
  }

  PROBLEMS.forEach(problem => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = problem.label;
    button.addEventListener("click", () => {
      input.value = "";
      show(problem.label);
    });
    chips.append(button);
  });

  document.getElementById("problemForm").addEventListener("submit", event => {
    event.preventDefault();
    const text = input.value.trim();
    if (text) show(text);
  });

  document.getElementById("problemBox").classList.remove("hidden");
}
