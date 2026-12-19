// JEOPARDY GAME DATA - Hier kannst du alle Fragen ändern!

const GAME_DATA = {
  categoriesRound1: [

    // ──────────────────────────────────────────
    // 1. SCHWEIZ
    // ──────────────────────────────────────────
    {
      name: "Schweiz",
      questions: [
        { value: 100, question: "Wie viele Kantone hat die Schweiz?", answer: "26" },
        { value: 200, question: "Welcher Fluss fliesst durch Basel?", answer: "Rhein" },
        { value: 300, question: "Wie heisst der höchste Berg der Schweiz?", answer: "Dufourspitze (4634 m, Monte-Rosa-Massiv)" },
        { value: 400, question: "Auf welches Jahr ist der Bundesbrief datiert, der als Gründung der Eidgenossenschaft gilt?", answer: "1291" },
        { value: 500, question: "Welcher ist der flächenmässig grösste Kanton der Schweiz?", answer: "Graubünden" }
      ]
    },

    // ──────────────────────────────────────────
    // 2. HIP-HOP & RAP
    // ──────────────────────────────────────────
    {
      name: "Hip-Hop & Rap",
      questions: [
        { value: 100, question: "Wie heisst das Alter Ego von Eminem?", answer: "Slim Shady" },
        { value: 200, question: "Aus welcher Stadt kommt Drake?", answer: "Toronto (Kanada)" },
        { value: 300, question: "Welcher Rapper veröffentlichte das Album «To Pimp a Butterfly»?", answer: "Kendrick Lamar" },
        { value: 400, question: "Wie lautet der bürgerliche Name von Jay-Z?", answer: "Shawn Carter" },
        { value: 500, question: "Wie heisst das Debütalbum von The Notorious B.I.G. aus dem Jahr 1994?", answer: "Ready to Die" }
      ]
    },

    // ──────────────────────────────────────────
    // 3. ESSEN & TRINKEN
    // ──────────────────────────────────────────
    {
      name: "Essen & Trinken",
      questions: [
        { value: 100, question: "Aus welchem Land stammt die Pizza Margherita?", answer: "Italien" },
        { value: 200, question: "Was ist die Hauptzutat von Guacamole?", answer: "Avocado" },
        { value: 300, question: "Welches Gewürz gilt als das teuerste der Welt?", answer: "Safran" },
        { value: 400, question: "Aus welcher Bohne wird Tofu hergestellt?", answer: "Sojabohne" },
        { value: 500, question: "Wie heisst die Skala, mit der die Schärfe von Chilis gemessen wird?", answer: "Scoville-Skala" }
      ]
    },

    // ──────────────────────────────────────────
    // 4. WER IST DAS? (Bild wird angezeigt)
    // ──────────────────────────────────────────
    {
      name: "Wer ist das?",
      questions: [
        { value: 100, type: "image", question: "Wer ist das?", answer: "Cristiano Ronaldo", imageUrl: "/images/wer_100.jpg" },
        { value: 200, type: "image", question: "Wer ist das?", answer: "Rihanna", imageUrl: "/images/wer_200.jpg" },
        { value: 300, type: "image", question: "Wer ist das?", answer: "Xherdan Shaqiri", imageUrl: "/images/wer_300.jpg" },
        { value: 400, type: "image", question: "Wer ist das?", answer: "Lara Gut-Behrami", imageUrl: "/images/wer_400.jpg" },
        { value: 500, type: "image", question: "Wer ist das?", answer: "Alain Berset (Alt-Bundesrat)", imageUrl: "/images/wer_500.jpg" }
      ]
    },

    // ──────────────────────────────────────────
    // 5. INTERNET & TECH
    // ──────────────────────────────────────────
    {
      name: "Internet & Tech",
      questions: [
        { value: 100, question: "Welchem Konzern gehört Instagram?", answer: "Meta (früher Facebook)" },
        { value: 200, question: "Welche App gehört dem chinesischen Unternehmen ByteDance?", answer: "TikTok" },
        { value: 300, question: "Wofür steht «www» in Internetadressen?", answer: "World Wide Web" },
        { value: 400, question: "In welchem Jahr wurde Facebook gegründet?", answer: "2004" },
        { value: 500, question: "Wer erfand das World Wide Web, und an welchem Forschungszentrum?", answer: "Tim Berners-Lee am CERN in Genf" }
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
        { value: 300, type: "estimate", timeLimit: 30, question: "Wie viele Meter hoch ist das Matterhorn? – Antworte nur mit einer Zahl!", answer: "4478" },
        { value: 300, type: "estimate", timeLimit: 30, question: "Wie viele Tasten hat ein normales Klavier? – Antworte nur mit einer Zahl!", answer: "88" },
        { value: 300, type: "estimate", timeLimit: 30, question: "Wie viele Staaten sind Mitglied der UNO? – Antworte nur mit einer Zahl!", answer: "193" },
        { value: 300, type: "estimate", timeLimit: 30, question: "Wie viele Meter hoch ist der Eiffelturm inklusive Antennen? – Antworte nur mit einer Zahl!", answer: "330" },
        { value: 300, type: "estimate", timeLimit: 30, question: "Wie viele Minuten hat ein Tag? – Antworte nur mit einer Zahl!", answer: "1440" }
      ]
    },

    // ──────────────────────────────────────────
    // 7. FILME & SERIEN
    // ──────────────────────────────────────────
    {
      name: "Filme & Serien",
      questions: [
        { value: 200, question: "Wie heisst der Zauberschüler mit der blitzförmigen Narbe auf der Stirn?", answer: "Harry Potter" },
        { value: 400, question: "In welcher Serie wird der Chemielehrer Walter White zum Drogenkoch?", answer: "Breaking Bad" },
        { value: 600, question: "Wie heisst die Kleinstadt, in der «Stranger Things» spielt?", answer: "Hawkins (Indiana)" },
        { value: 800, question: "Wer führte Regie bei «Pulp Fiction»?", answer: "Quentin Tarantino" },
        { value: 1000, question: "Welcher Film gewann 1998 elf Oscars, darunter den für den besten Film?", answer: "Titanic" }
      ]
    },

    // ──────────────────────────────────────────
    // 8. MUSIK
    // ──────────────────────────────────────────
    {
      name: "Musik",
      questions: [
        { value: 200, question: "Welche Sängerin wird «Queen B» genannt?", answer: "Beyoncé" },
        { value: 400, question: "Aus welchem Land kommt die Band ABBA?", answer: "Schweden" },
        { value: 600, question: "Wie heisst der Sänger von Coldplay?", answer: "Chris Martin" },
        { value: 800, question: "Welcher schwedische DJ landete 2013 mit «Wake Me Up» einen Welthit?", answer: "Avicii" },
        { value: 1000, question: "Welches Orchesterinstrument hat in der Regel 47 Saiten?", answer: "Harfe (Konzertharfe)" }
      ]
    },

    // ──────────────────────────────────────────
    // 9. SPORT
    // ──────────────────────────────────────────
    {
      name: "Sport",
      questions: [
        { value: 200, question: "Wie viele Spieler einer Mannschaft stehen beim Fussball gleichzeitig auf dem Feld?", answer: "11" },
        { value: 400, question: "Welcher Schweizer Tennisspieler gewann 20 Grand-Slam-Titel im Einzel?", answer: "Roger Federer" },
        { value: 600, question: "Wie lang ist ein Marathon genau?", answer: "42,195 km" },
        { value: 800, question: "In welcher Sportart gibt es den «Albatros»?", answer: "Golf (3 Schläge unter Par)" },
        { value: 1000, question: "Welcher Klub wurde von 2010 bis 2017 achtmal in Folge Schweizer Fussballmeister?", answer: "FC Basel" }
      ]
    },

    // ──────────────────────────────────────────
    // 10. BILDERRÄTSEL: FLAGGEN (Bild wird angezeigt)
    // ──────────────────────────────────────────
    {
      name: "Welche Flagge?",
      questions: [
        { value: 200, type: "image", question: "Welches Land hat diese Flagge?", answer: "Japan", imageUrl: "/images/flag_japan.jpg" },
        { value: 400, type: "image", question: "Welches Land hat diese Flagge?", answer: "Schweden", imageUrl: "/images/flag_schweden.jpg" },
        { value: 600, type: "image", question: "Welches Land hat diese Flagge?", answer: "Griechenland", imageUrl: "/images/flag_griechenland.jpg" },
        { value: 800, type: "image", question: "Welches Land hat diese Flagge?", answer: "Bangladesch", imageUrl: "/images/flag_bangladesch.jpg" },
        { value: 1000, type: "image", question: "Welches Land hat diese Flagge?", answer: "Laos", imageUrl: "/images/flag_laos.jpg" }
      ]
    }

  ]
};
