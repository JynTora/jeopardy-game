// JEOPARDY GAME DATA - Hier kannst du alle Fragen ändern!

const GAME_DATA = {
  categoriesRound1: [

    // ──────────────────────────────────────────
    // 1. ALLGEMEINWISSEN
    // ──────────────────────────────────────────
    {
      name: "Allgemeinwissen",
      questions: [
        { value: 100, question: "Wie viele Kontinente hat die Erde?", answer: "7" },
        { value: 200, question: "Was ist die chemische Formel von Wasser?", answer: "H₂O" },
        { value: 300, question: "Welche Sprache hat weltweit die meisten Muttersprachler?", answer: "Mandarin (Chinesisch)" },
        { value: 400, question: "In welchem Jahr wurde die Berliner Mauer gebaut?", answer: "1961" },
        { value: 500, question: "Wie heisst der Effekt, bei dem sich Licht in einem Medium langsamer bewegt als im Vakuum und deshalb gebrochen wird?", answer: "Brechung (Refraktion)" }
      ]
    },

    // ──────────────────────────────────────────
    // 2. MARVEL MCU
    // ──────────────────────────────────────────
    {
      name: "Marvel MCU",
      questions: [
        { value: 100, question: "In welchem Film tritt Spider-Man zum ersten Mal im Marvel Cinematic Universe auf?", answer: "Captain America: Civil War (2016)" },
        { value: 200, question: "Welche Farbe hat der Reality Stone (auch bekannt als Aether)?", answer: "Rot" },
        { value: 300, question: "Welcher Infinity Stone befindet sich in Visions Stirn?", answer: "Mind Stone (Gedanken-Stein)" },
        { value: 400, question: "Wie lautet der bürgerliche Name von Killmonger in Black Panther?", answer: "Erik Stevens (N'Jadaka)" },
        { value: 500, question: "Auf welchem Planeten befindet sich laut Red Skull der Soul Stone?", answer: "Vormir" }
      ]
    },

    // ──────────────────────────────────────────
    // 3. ZURÜCK IN DIE SCHULE
    // ──────────────────────────────────────────
    {
      name: "Zurück in die Schule",
      questions: [
        { value: 100, question: "Was ist 12 × 12?", answer: "144" },
        { value: 200, question: "In welchem Jahr endete der Zweite Weltkrieg?", answer: "1945" },
        { value: 300, question: "Wie lautet der Satz des Pythagoras?", answer: "a² + b² = c²" },
        { value: 400, question: "Wie heisst das Gesetz, das besagt: Kraft = Masse × Beschleunigung?", answer: "Zweites Newtonsches Gesetz (F = m × a)" },
        { value: 500, question: "Welches Element hat die Ordnungszahl 79 im Periodensystem?", answer: "Gold (Au)" }
      ]
    },

    // ──────────────────────────────────────────
    // 4. ERDKUNDE
    // ──────────────────────────────────────────
    {
      name: "Erdkunde",
      questions: [
        { value: 100, question: "Was ist die Hauptstadt von Australien?", answer: "Canberra" },
        { value: 200, question: "Welcher Fluss ist der längste der Welt?", answer: "Nil (ca. 6.650 km)" },
        { value: 300, question: "In welchem Land liegt der Kilimandscharo?", answer: "Tansania" },
        { value: 400, question: "Wie heisst die Meerenge zwischen Spanien und Marokko?", answer: "Strasse von Gibraltar" },
        { value: 500, question: "Welcher Ozean ist flächenmässig der kleinste der Erde?", answer: "Arktischer Ozean (Nordpolarmeer)" }
      ]
    },

    // ──────────────────────────────────────────
    // 5. SPORT
    // ──────────────────────────────────────────
    {
      name: "Sport",
      questions: [
        { value: 100, question: "In welcher Stadt fanden die Olympischen Sommerspiele 2020 statt?", answer: "Tokio (Japan)" },
        { value: 200, question: "In welcher Stadt fanden die ersten modernen Olympischen Spiele 1896 statt?", answer: "Athen (Griechenland)" },
        { value: 300, question: "Welches Land hat die meisten Fussball-Weltmeistertitel gewonnen?", answer: "Brasilien (5 Titel)" },
        { value: 400, question: "Wie heisst der Wettkampf, bei dem Athleten 100m, Hochsprung, Kugelstosson und weitere 7 Disziplinen absolvieren?", answer: "Zehnkampf (Decathlon)" },
        { value: 500, question: "In welchem Jahr und welcher Stadt gewann die Schweiz ihren bislang einzigen Fussball-WM-Halbfinaleinzug?", answer: "1954 in der Schweiz selbst (Gastgeber)" }
      ]
    }

  ],

  categoriesRound2: [

    // ──────────────────────────────────────────
    // 6. SCHÄTZFRAGEN (alle 300 Punkte, nur Zahlen!)
    // ──────────────────────────────────────────
    {
      name: "Schätzfragen",
      questions: [
        { value: 300, type: "estimate", timeLimit: 30, question: "Wie viele Kilometer ist die Chinesische Mauer lang? (Gesamtlänge aller Abschnitte) – Antworte nur mit einer Zahl!", answer: "21196" },
        { value: 300, type: "estimate", timeLimit: 30, question: "Wie viele Knochen hat ein erwachsener Mensch? – Antworte nur mit einer Zahl!", answer: "206" },
        { value: 300, type: "estimate", timeLimit: 30, question: "Wie viele Kilometer liegt die Erde durchschnittlich von der Sonne entfernt? – Antworte nur mit einer Zahl!", answer: "150000000" },
        { value: 300, type: "estimate", timeLimit: 30, question: "Wie viele Mal schlägt das menschliche Herz durchschnittlich pro Jahr? – Antworte nur mit einer Zahl!", answer: "37500000" },
        { value: 300, type: "estimate", timeLimit: 30, question: "Wie viele Atome befinden sich ungefähr in einem 10 cm langen menschlichen Haar? – Antworte nur mit einer Zahl!", answer: "5000000000000000000" }
      ]
    },

    // ──────────────────────────────────────────
    // 7. FILM & KINO
    // ──────────────────────────────────────────
    {
      name: "Film & Kino",
      questions: [
        { value: 200, question: "Welcher Schauspieler spielte den Joker in 'The Dark Knight' und starb kurz nach den Dreharbeiten?", answer: "Heath Ledger" },
        { value: 400, question: "In welchem Film sagt jemand den berühmten Satz: «Ich sehe tote Menschen»?", answer: "The Sixth Sense (1999)" },
        { value: 600, question: "Wie heisst der Regisseur von Inception, Interstellar und The Dark Knight?", answer: "Christopher Nolan" },
        { value: 800, question: "In welchem Land spielt der Film «Parasite» (2019), der als erster nicht-englischsprachiger Film den Oscar für den besten Film gewann?", answer: "Südkorea" },
        { value: 1000, question: "Wie heisst der japanische Animationsfilm von Hayao Miyazaki, der 2003 den Oscar für den besten Animationsfilm gewann?", answer: "Chihiros Reise ins Zauberland (Spirited Away)" }
      ]
    },

    // ──────────────────────────────────────────
    // 8. MUSIK
    // ──────────────────────────────────────────
    {
      name: "Musik",
      questions: [
        { value: 200, question: "Welche Band sang «Bohemian Rhapsody»?", answer: "Queen" },
        { value: 400, question: "In welcher Stadt wurde das berühmte Beatles-Album «Abbey Road» aufgenommen?", answer: "London" },
        { value: 600, question: "Wie heisst Michael Jacksons berühmter Tanzschritt, bei dem er sich scheinbar rückwärts bewegt?", answer: "Moonwalk" },
        { value: 800, question: "Welche Sängerin ist unter dem bürgerlichen Namen Stefani Joanne Angelina Germanotta bekannt?", answer: "Lady Gaga" },
        { value: 1000, question: "In welchem Jahr erschien Michael Jacksons Album «Thriller», das meistverkaufte Album aller Zeiten?", answer: "1982" }
      ]
    },

    // ──────────────────────────────────────────
    // 9. WISSENSCHAFT & NATUR
    // ──────────────────────────────────────────
    {
      name: "Wissenschaft & Natur",
      questions: [
        { value: 200, question: "Welches Tier ist das grösste Landsäugetier der Erde?", answer: "Afrikanischer Elefant" },
        { value: 400, question: "Was misst die Richterskala?", answer: "Die Stärke von Erdbeben" },
        { value: 600, question: "Wie heisst der Prozess, bei dem Pflanzen Sonnenlicht in Energie umwandeln?", answer: "Photosynthese" },
        { value: 800, question: "Welches ist das einzige Metall, das bei Raumtemperatur flüssig ist?", answer: "Quecksilber (Hg)" },
        { value: 1000, question: "Wie heisst das Phänomen, bei dem ein Quantenteilchen scheinbar gleichzeitig an zwei Orten existiert, bis es beobachtet wird?", answer: "Quantensuperposition (Schrödinger-Prinzip)" }
      ]
    },

    // ──────────────────────────────────────────
    // 10. GESCHICHTE
    // ──────────────────────────────────────────
    {
      name: "Geschichte",
      questions: [
        { value: 200, question: "In welchem Jahr entdeckte Kolumbus Amerika?", answer: "1492" },
        { value: 400, question: "Wie hiess die erste Atombombe, die im Zweiten Weltkrieg abgeworfen wurde?", answer: "Little Boy (auf Hiroshima, 6. August 1945)" },
        { value: 600, question: "Welches Ereignis löste offiziell den Ersten Weltkrieg aus?", answer: "Die Ermordung von Erzherzog Franz Ferdinand in Sarajevo (1914)" },
        { value: 800, question: "Wer war der erste Mensch, der den Südpol erreichte, und in welchem Jahr?", answer: "Roald Amundsen – 1911" },
        { value: 1000, question: "Welches antike Bauwerk liess Kaiser Hadrian in Britannien errichten, um das Römische Reich von den nördlichen Stämmen zu schützen?", answer: "Hadrianswall – fertiggestellt ca. 128 n. Chr." }
      ]
    }

  ]
};
