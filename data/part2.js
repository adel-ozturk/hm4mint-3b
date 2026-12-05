window.HM4MINT = window.HM4MINT || {};
window.HM4MINT.parts = window.HM4MINT.parts || {};

(function () {
  const BASE = "https://hm4mint.nrw/hm1/link/HoeherMathem1/Teil2FolgenReihenStetigF/";

  window.HM4MINT.parts.part2 = {
    id: "part2",
    short: "Teil 2",
    title: "Teil 2: Folgen, Reihen & Stetigkeit",
    subtitle: "Kapitel 1–11 · Zwischenprüfungen 2.1–2.6",
    thresholdPct: 80,
    overviewUrl: BASE + "Zwisch/Gen",
    zps: [
      {
        id: "zp21", short: "ZP 2.1", topic: "Grundlagen & Beweise", chapters: "Kap. 1–2",
        title: "Zwischenprüfung 2.1: Grundlagen und Beweise (Kapitel 1 + 2)",
        tasks: [
          {
            id: "t21_1",
            name: "Aufgabe 1 – Widerspruchsbeweis aufstellen (Annahme für x² = 2 ⇒ x ≠ 0)",
            url: BASE + "Zwisch/GrundlBeweisKap12/Aufgab1",
            courses: [{ label: "Kap. 1.1", url: BASE + "1BeweisMathemAusdru/FormenMathemBeweis" }],
            videos: [
              { id: "v2_67841", ch: "1.1", src: "TIB", title: "Direkter und indirekter Beweis (Beispiel)", url: "https://av.tib.eu/player/67841" },
              { id: "v2_67985", ch: "1.1", src: "TIB", title: "Zusammenfassung Beweisarten + Indirekter Beweis & Widerspruchsbeweis", url: "https://av.tib.eu/player/67985" }
            ]
          },
          {
            id: "t21_2",
            name: "Aufgabe 2 – Vollständige Induktion (2ⁿ > n² für n ≥ 5, Lücken IA/IV/IS)",
            url: BASE + "Zwisch/GrundlBeweisKap12/Aufgab2",
            courses: [{ label: "Kap. 1.2", url: BASE + "1BeweisMathemAusdru/VollstIndukt" }],
            videos: [
              { id: "v2_68147", ch: "1.2", src: "TIB", title: "Das Induktionsprinzip (Einführung)", url: "https://av.tib.eu/player/68147" },
              { id: "v2_68148", ch: "1.2", src: "TIB", title: "Vollständige Induktion zur geometrischen Summenformel", url: "https://av.tib.eu/player/68148" },
              { id: "v2_68027", ch: "1.2", src: "TIB", title: "Begründung der Bernoullischen Ungleichung", url: "https://av.tib.eu/player/68027" },
              { id: "v2_68030", ch: "1.2", src: "TIB", title: "Ungleichung zwischen geometrischem und arithmetischem Mittel", url: "https://av.tib.eu/player/68030" }
            ]
          },
          {
            id: "t21_3",
            name: "Aufgabe 3 – Summe mit Binomialkoeffizienten-Identitäten berechnen",
            url: BASE + "Zwisch/GrundlBeweisKap12/Aufgab3",
            courses: [{ label: "Kap. 1.3", url: BASE + "1BeweisMathemAusdru/Binomi" }],
            videos: [
              { id: "v2_67853", ch: "1.3", src: "TIB", title: "Binomialidentitäten und der binomische Lehrsatz", url: "https://av.tib.eu/player/67853" }
            ]
          },
          {
            id: "t21_4",
            name: "Aufgabe 4 – Beschränktheit, Supremum, Infimum, Maximum & Minimum einer Teilmenge von ℚ",
            url: BASE + "Zwisch/GrundlBeweisKap12/Aufgab4",
            courses: [
              { label: "Kap. 2.3", url: BASE + "2CharakDerReelleZahlen/BeschrMengen" },
              { label: "Kap. 2.4", url: BASE + "2CharakDerReelleZahlen/Vollst" }
            ],
            videos: [
              { id: "v2_68149", ch: "2.4", src: "TIB", title: "Definitionen von Supremum und Infimum und deren Eigenschaften", url: "https://av.tib.eu/player/68149" },
              { id: "v2_68119", ch: "2.4", src: "TIB", title: "Erläuterung zur Vollständigkeit", url: "https://av.tib.eu/player/68119" },
              { id: "v2_68153", ch: "2.4", src: "TIB", title: "Folgerungen aus der Vollständigkeit der reellen Zahlen", url: "https://av.tib.eu/player/68153" }
            ]
          },
          {
            id: "t21_5",
            name: "Aufgabe 5 – Betragsungleichung |7x² − 28x + 21| ≤ 8 mit Fallunterscheidung lösen",
            url: BASE + "Zwisch/GrundlBeweisKap12/Aufgab5",
            courses: [{ label: "Kap. 2.2", url: BASE + "2CharakDerReelleZahlen/AnordnBetrag" }],
            videos: [
              { id: "v2_67942", ch: "2.2", src: "TIB", title: "Anordnungsrelation für die reellen Zahlen", url: "https://av.tib.eu/player/67942" },
              { id: "v2_68152", ch: "2.2", src: "TIB", title: "Ordnungsrelation & Betrag mit Eigenschaften", url: "https://av.tib.eu/player/68152" }
            ]
          },
          {
            id: "t21_6",
            name: "Aufgabe 6 – Induktionsanfang & -schritt korrekt identifizieren (rationale Zahl zw. 1/(m+1) und 1/m)",
            url: BASE + "Zwisch/GrundlBeweisKap12/Aufgab6",
            courses: [{ label: "Kap. 1.2", url: BASE + "1BeweisMathemAusdru/VollstIndukt" }],
            note: "Nutzt die Induktions-Videos aus Aufgabe 2."
          },
          {
            id: "t21_extra", isExtra: true,
            name: "Ergänzende Videos Kap. 2.1: Körperaxiome und Rechenregeln",
            courses: [{ label: "Kap. 2.1", url: BASE + "2CharakDerReelleZahlen/KoerpeRechen" }],
            videos: [
              { id: "v2_68089", ch: "2.1", src: "TIB", title: "Körperaxiome am Beispiel", url: "https://av.tib.eu/player/68089" },
              { id: "v2_68082", ch: "2.1", src: "TIB", title: "Besprechung der Körperaxiome", url: "https://av.tib.eu/player/68082" },
              { id: "v2_67854", ch: "2.1", src: "TIB", title: "Weitere Folgerung aus den Körperaxiomen mit Beispielen", url: "https://av.tib.eu/player/67854" },
              { id: "v2_67972", ch: "2.1", src: "TIB", title: "Rechenregeln in Körpern (diskutiert und bewiesen)", url: "https://av.tib.eu/player/67972" }
            ]
          }
        ]
      },
      {
        id: "zp22", short: "ZP 2.2", topic: "Abbildungen", chapters: "Kap. 4",
        title: "Zwischenprüfung 2.2: Abbildungen (Kapitel 4)",
        tasks: [
          {
            id: "t22_1",
            name: "Aufgabe 1 – Zuordnungen auf Abbildungseigenschaft prüfen & Definitionsintervall bestimmen",
            url: BASE + "Zwisch/AbbildKap4/Aufgab1",
            courses: [
              { label: "Kap. 4.1", url: BASE + "4Abbild/AbbildVerket" },
              { label: "Kap. 4.3", url: BASE + "4Abbild/ReelleFunktiMonoto" }
            ],
            videos: [
              { id: "v2_67963", ch: "4.1", src: "TIB", title: "Kurze Zusammenfassung des Abbildungsbegriffs", url: "https://av.tib.eu/player/67963" },
              { id: "v2_67921", ch: "4.3", src: "TIB", title: "Zusammenfassung zu reellen Funktionen", url: "https://av.tib.eu/player/67921" }
            ]
          },
          {
            id: "t22_2",
            name: "Aufgabe 2 – Parameter für Injektivität bestimmen & partielle Umkehrfunktion angeben",
            url: BASE + "Zwisch/AbbildKap4/Aufgab2",
            courses: [{ label: "Kap. 4.2", url: BASE + "4Abbild/InjektSurjekBijekt" }],
            videos: [
              { id: "v2_147", ch: "4.2", src: "HMK", title: "Eigenschaften von Abbildungen (Injektivität, Surjektivität, Bijektivität)", url: "https://www.hm-kompakt.de/video?watch=147" },
              { id: "v2_67956", ch: "4.2", src: "TIB", title: "Wiederholung zu Injektivität, Surjektivität & Bijektivität", url: "https://av.tib.eu/player/67956" },
              { id: "v2_67989", ch: "4.2", src: "TIB", title: "Anschauliches Beispiel einer Abbildung (Gummibären)", url: "https://av.tib.eu/player/67989" },
              { id: "v2_67933", ch: "4.2", src: "TIB", title: "Grundlegende Idee der Umkehrabbildung (TIB AV)", url: "https://av.tib.eu/player/67933" },
              { id: "v2_148", ch: "4.2", src: "HMK", title: "Grundlegende Idee der Umkehrabbildung (HM-Kompakt)", url: "https://www.hm-kompakt.de/video?watch=148" }
            ]
          },
          {
            id: "t22_3",
            name: "Aufgabe 3 – Monotonie, Injektivität & Surjektivität einer quadratischen Abbildung prüfen",
            url: BASE + "Zwisch/AbbildKap4/Aufgab3",
            courses: [{ label: "Kap. 4.3", url: BASE + "4Abbild/ReelleFunktiMonoto" }],
            videos: [
              { id: "v2_67982", ch: "4.3", src: "TIB", title: "Monotonie & Umkehrfunktion (u. a. n-te Wurzelfunktion)", url: "https://av.tib.eu/player/67982" }
            ],
            note: "Zusätzlich Injektivität/Surjektivität (Videos aus Aufgabe 2)."
          },
          {
            id: "t22_4",
            name: "Aufgabe 4 – Längstes Injektivitäts- & Monotonieintervall einer abschnittsweisen Funktion",
            url: BASE + "Zwisch/AbbildKap4/Aufgab4",
            courses: [{ label: "Kap. 4.3", url: BASE + "4Abbild/ReelleFunktiMonoto" }],
            note: "Nutzt die Videos zu Injektivität und Monotonie aus Aufgabe 2 & 3."
          },
          {
            id: "t22_5",
            name: "Aufgabe 5 – Kompositionen f∘g, g∘f und Funktionswerte von T∘S berechnen",
            url: BASE + "Zwisch/AbbildKap4/Aufgab5",
            courses: [{ label: "Kap. 4.1", url: BASE + "4Abbild/AbbildVerket" }],
            videos: [
              { id: "v2_68020", ch: "4.1", src: "TIB", title: "Komposition von Abbildungen anhand kurzer Beispiele (TIB AV)", url: "https://av.tib.eu/player/68020" },
              { id: "v2_155", ch: "4.1", src: "HMK", title: "Komposition von Abbildungen anhand kurzer Beispiele (HM-Kompakt)", url: "https://www.hm-kompakt.de/video?watch=155" }
            ]
          },
          {
            id: "t22_extra", isExtra: true,
            name: "Ergänzendes Video Kap. 4.4: Abzählbarkeit",
            courses: [{ label: "Kap. 4.4", url: BASE + "4Abbild/Abzaeh" }],
            videos: [
              { id: "v2_68087", ch: "4.4", src: "TIB", title: "Erklärung zur Überabzählbarkeit von ℝ", url: "https://av.tib.eu/player/68087" }
            ]
          }
        ]
      },
      {
        id: "zp23", short: "ZP 2.3", topic: "Folgen", chapters: "Kap. 5–7",
        title: "Zwischenprüfung 2.3: Folgen (Kapitel 5 + 6 + 7)",
        tasks: [
          {
            id: "t23_1",
            name: "Aufgabe 1 – Konvergente Folgen auswählen",
            url: BASE + "Zwisch/FolgenKap567/Aufgab1",
            courses: [
              { label: "Kap. 5.1", url: BASE + "5KonverVonFolgen/ReelleFolgen" },
              { label: "Kap. 5.2", url: BASE + "5KonverVonFolgen/Folgen" }
            ],
            videos: [
              { id: "v2_300", ch: "5.1", src: "HMK", title: "Folgen und ihre Wertemengen", url: "https://www.hm-kompakt.de/video?watch=300" },
              { id: "v2_68129", ch: "5.1", src: "TIB", title: "Definition einer Folge und zwei einfache Beispiele", url: "https://av.tib.eu/player/68129" },
              { id: "v2_302", ch: "5.2", src: "HMK", title: "Konvergenz, Nullfolge und Divergenz", url: "https://www.hm-kompakt.de/video?watch=302" },
              { id: "v2_68126", ch: "5.2", src: "TIB", title: "Begriffe Konvergenz und Divergenz anhand von Beispielen", url: "https://av.tib.eu/player/68126" },
              { id: "v2_67862", ch: "5.2", src: "TIB", title: "Konvergenz und Beschränktheit", url: "https://av.tib.eu/player/67862" }
            ]
          },
          {
            id: "t23_2",
            name: "Aufgabe 2 – Grenzwerte gebrochen-rationaler Folgen in ℝ ∪ {±∞}",
            url: BASE + "Zwisch/FolgenKap567/Aufgab2",
            courses: [
              { label: "Kap. 5.2", url: BASE + "5KonverVonFolgen/Folgen" },
              { label: "Kap. 6.1", url: BASE + "6WeiterZuFolgen/BestimDiverg" }
            ],
            videos: [
              { id: "v2_305", ch: "5.2", src: "HMK", title: "Grenzwertregeln für Folgen", url: "https://www.hm-kompakt.de/video?watch=305" },
              { id: "v2_67995", ch: "5.2", src: "TIB", title: "Beweis und Anwendung der Grenzwertregeln", url: "https://av.tib.eu/player/67995" },
              { id: "v2_67844", ch: "5.2", src: "TIB", title: "Veranschaulichung der Grenzwertregeln an Beispielen", url: "https://av.tib.eu/player/67844" },
              { id: "v2_308", ch: "6.1", src: "HMK", title: "Definition bestimmte Divergenz gegen ±∞", url: "https://www.hm-kompakt.de/video?watch=308" },
              { id: "v2_68116", ch: "6.1", src: "TIB", title: "Rechenregeln mit bestimmter Divergenz", url: "https://av.tib.eu/player/68116" }
            ]
          },
          {
            id: "t23_3",
            name: "Aufgabe 3 – Grenzwerte gemischter Folgen (Polynome/Exponentialterme) in ℝ ∪ {±∞}",
            url: BASE + "Zwisch/FolgenKap567/Aufgab3",
            courses: [
              { label: "Kap. 5.2", url: BASE + "5KonverVonFolgen/Folgen" },
              { label: "Kap. 5.4", url: BASE + "5KonverVonFolgen/Konver" }
            ],
            videos: [
              { id: "v2_310", ch: "5.2", src: "HMK", title: "Laufvariable im Exponenten (exponentielle vs. polynomiale Folgen)", url: "https://www.hm-kompakt.de/video?watch=310" },
              { id: "v2_68137", ch: "5.4", src: "TIB", title: "Sandwichtheorem / Einschnürungssatz", url: "https://av.tib.eu/player/68137" },
              { id: "v2_68117", ch: "5.4", src: "TIB", title: "Teilfolgen und Häufungspunkte", url: "https://av.tib.eu/player/68117" }
            ]
          },
          {
            id: "t23_4",
            name: "Aufgabe 4 – Grenzwert einer rekursiv definierten Folge (a₀ = 3, aₙ₊₁ = 2/3 aₙ + 5)",
            url: BASE + "Zwisch/FolgenKap567/Aufgab4",
            courses: [
              { label: "Kap. 5.1", url: BASE + "5KonverVonFolgen/ReelleFolgen" },
              { label: "Kap. 5.3", url: BASE + "5KonverVonFolgen/MonotoKonver" }
            ],
            videos: [
              { id: "v2_301", ch: "5.1", src: "HMK", title: "Monotonie und Beschränktheit anhand von Beispielen", url: "https://www.hm-kompakt.de/video?watch=301" },
              { id: "v2_304", ch: "5.3", src: "HMK", title: "Konvergenz beschränkter monotoner Folgen", url: "https://www.hm-kompakt.de/video?watch=304" },
              { id: "v2_67981", ch: "5.3", src: "TIB", title: "Beweisführung zur monotonen Konvergenz", url: "https://av.tib.eu/player/67981" },
              { id: "v2_67828", ch: "5.3", src: "TIB", title: "Anschauliche Beispiele zur monotonen Konvergenz", url: "https://av.tib.eu/player/67828" },
              { id: "v2_68114", ch: "5.3", src: "TIB", title: "Allgemeine binomische Formel & geometrische Summenformel (Euler-Folge)", url: "https://av.tib.eu/player/68114" }
            ]
          },
          {
            id: "t23_5",
            name: "Aufgabe 5 – Grenzwert einer Folge mit Wurzeldifferenz (√(16n²+3n) − √(16n²−3n+3))",
            url: BASE + "Zwisch/FolgenKap567/Aufgab5",
            courses: [{ label: "Kap. 5.2", url: BASE + "5KonverVonFolgen/Folgen" }],
            note: "Nutzt die Grenzwertregeln aus Aufgabe 2 (+ Erweitern mit dritter binomischer Formel)."
          },
          {
            id: "t23_6",
            name: "Aufgabe 6 – Grenzwert einer gebr.-rationalen Folge & Monotonie/Konvergenz rekursiver Folge",
            url: BASE + "Zwisch/FolgenKap567/Aufgab6",
            courses: [{ label: "Kap. 5.3", url: BASE + "5KonverVonFolgen/MonotoKonver" }],
            note: "Kombiniert Grenzwertregeln (Aufgabe 2) und Monotone Konvergenz (Aufgabe 4)."
          },
          {
            id: "t23_7",
            name: "Aufgabe 7 – Intervallschachtelungen erkennen & gemeinsamen Punkt bestimmen",
            url: BASE + "Zwisch/FolgenKap567/Proble7",
            courses: [{ label: "Kap. 7.3", url: BASE + "7Interv/Interv/1" }],
            videos: [
              { id: "v2_67874", ch: "7.3", src: "TIB", title: "Umfassende Behandlung von Intervallschachtelungen", url: "https://av.tib.eu/player/67874" }
            ]
          },
          {
            id: "t23_8",
            name: "Aufgabe 8 – Mengen in Intervallschreibweise & Intervallhalbierungsmethode zur Nullstellensuche",
            url: BASE + "Zwisch/FolgenKap567/Aufgab8",
            courses: [
              { label: "Kap. 7.2", url: BASE + "7Interv/OffeneAbgescTeilme" },
              { label: "Kap. 7.3", url: BASE + "7Interv/Interv/1" }
            ],
            videos: [
              { id: "v2_67979", ch: "7.2", src: "TIB", title: "Erinnerung an Intervalle & offene Mengen (ε-Umgebungen)", url: "https://av.tib.eu/player/67979" },
              { id: "v2_67849", ch: "7.2", src: "TIB", title: "Abgeschlossene Mengen inkl. Ausblick auf komplexe Erweiterung", url: "https://av.tib.eu/player/67849" },
              { id: "v2_408", ch: "7.3", src: "HMK", title: "Nullstellenbestimmung per Intervallhalbierung", url: "https://www.hm-kompakt.de/video?watch=408" },
              { id: "v2_68130", ch: "7.3", src: "TIB", title: "Algorithmus zur Intervallhalbierung", url: "https://av.tib.eu/player/68130" },
              { id: "v2_67917", ch: "7.3", src: "TIB", title: "Beweis für reelle und komplexe Folgen + Anekdote", url: "https://av.tib.eu/player/67917" }
            ]
          }
        ]
      },
      {
        id: "zp24", short: "ZP 2.4", topic: "Reihen & Potenzreihen", chapters: "Kap. 8–9",
        title: "Zwischenprüfung 2.4: Reihen und Potenzreihen (Kapitel 8 + 9)",
        tasks: [
          {
            id: "t24_1",
            name: "Aufgabe 1 – Werte reeller und komplexer geometrischer Reihen",
            url: BASE + "Zwisch/ReihenPotenzKap89/Proble1",
            courses: [{ label: "Kap. 8.1", url: BASE + "8Reihen/ReihenKonver" }],
            videos: [
              { id: "v2_67986", ch: "8.1", src: "TIB", title: "Einstieg Reihen (Achilles und die Schildkröte)", url: "https://av.tib.eu/player/67986" },
              { id: "v2_312", ch: "8.1", src: "HMK", title: "Definition (komplexe) Reihe als Folge von Partialsummen", url: "https://www.hm-kompakt.de/video?watch=312" },
              { id: "v2_67976", ch: "8.1", src: "TIB", title: "Konvergenzbegriff für Reihen", url: "https://av.tib.eu/player/67976" },
              { id: "v2_67871", ch: "8.1", src: "TIB", title: "Dezimalbruchentwicklung reeller Zahlen", url: "https://av.tib.eu/media/67871" }
            ]
          },
          {
            id: "t24_2",
            name: "Aufgabe 2 – Konvergenzkriterien für Reihen (Wahrheitsaussagen prüfen)",
            url: BASE + "Zwisch/ReihenPotenzKap89/Proble2",
            courses: [
              { label: "Kap. 8.1", url: BASE + "8Reihen/ReihenKonver" },
              { label: "Kap. 8.2", url: BASE + "8Reihen/Konver" }
            ],
            videos: [
              { id: "v2_65751", ch: "8.1", src: "TIB", title: "Harmonische Reihe (Nullfolge ≠ Konvergenz der Reihe)", url: "https://av.tib.eu/player/65751" },
              { id: "v2_324", ch: "8.1", src: "HMK", title: "Linearität / Grenzwertregeln für Reihen", url: "https://www.hm-kompakt.de/video?watch=324" },
              { id: "v2_322", ch: "8.1", src: "HMK", title: "Konvergenz alternierender Reihen", url: "https://www.hm-kompakt.de/video?watch=322" },
              { id: "v2_67984", ch: "8.1", src: "TIB", title: "Leibniz-Kriterium & Fehlerabschätzung", url: "https://av.tib.eu/player/67984" },
              { id: "v2_320", ch: "8.2", src: "HMK", title: "Majoranten- und Minorantenkriterium", url: "https://www.hm-kompakt.de/video?watch=320" },
              { id: "v2_67994", ch: "8.2", src: "TIB", title: "Absolute Konvergenz mit Beispielen", url: "https://av.tib.eu/player/67994" },
              { id: "v2_67914", ch: "8.2", src: "TIB", title: "Majorantenkriterium & Dreiecksungleichung für abs. konv. Reihen", url: "https://av.tib.eu/player/67914" },
              { id: "v2_67987", ch: "8.2", src: "TIB", title: "Quotientenkriterium ausführlich", url: "https://av.tib.eu/player/67987" },
              { id: "v2_67899", ch: "8.2", src: "TIB", title: "Beispielreihe zum Quotientenkriterium", url: "https://av.tib.eu/player/67899" },
              { id: "v2_68111", ch: "8.2", src: "TIB", title: "Wurzelkriterium", url: "https://av.tib.eu/player/68111" },
              { id: "v2_323", ch: "8.2", src: "HMK", title: "Quotienten- und Wurzelkriterium", url: "https://www.hm-kompakt.de/video?watch=323" }
            ]
          },
          {
            id: "t24_3",
            name: "Aufgabe 3 – Teleskopreihe c/(4k² − 1) (Partialbruchzerlegung & Reihenwert)",
            url: BASE + "Zwisch/ReihenPotenzKap89/Aufgab3",
            courses: [{ label: "Kap. 8.1", url: BASE + "8Reihen/ReihenKonver" }],
            note: "Nutzt den Reihenbegriff über Partialsummen (Video 312 / 67976 aus Aufgabe 1)."
          },
          {
            id: "t24_4",
            name: "Aufgabe 4 – Konvergenzradius einer Potenzreihe mit dem Satz von Cauchy-Hadamard",
            url: BASE + "Zwisch/ReihenPotenzKap89/Aufgab4",
            courses: [{ label: "Kap. 9.1", url: BASE + "9Potenz/PotenzKonver" }],
            videos: [
              { id: "v2_67827", ch: "9.1", src: "TIB", title: "Konvergenz von Potenzreihen", url: "https://av.tib.eu/player/67827" },
              { id: "v2_68059", ch: "9.1", src: "TIB", title: "Definition des Konvergenzradius mit Beispielen", url: "https://av.tib.eu/player/68059" },
              { id: "v2_67909", ch: "9.1", src: "TIB", title: "Theoreme zur Berechnung des Konvergenzradius (Cauchy-Hadamard)", url: "https://av.tib.eu/player/67909" },
              { id: "v2_67822", ch: "9.1", src: "TIB", title: "Zusatz zur Stetigkeit von Potenzreihen", url: "https://av.tib.eu/player/67822" }
            ]
          },
          {
            id: "t24_5",
            name: "Aufgabe 5 – Konvergenzradius komplexer Potenzreihen bestimmen & Parameter anpassen",
            url: BASE + "Zwisch/ReihenPotenzKap89/Aufgab5",
            courses: [{ label: "Kap. 9.1", url: BASE + "9Potenz/PotenzKonver" }],
            note: "Nutzt die Konvergenzradius-Videos aus Aufgabe 4."
          },
          {
            id: "t24_6",
            name: "Aufgabe 6 – Geschlossener Funktionsausdruck einer Potenzreihe & trig. Additionstheoreme",
            url: BASE + "Zwisch/ReihenPotenzKap89/Aufgab6",
            courses: [{ label: "Kap. 9.2", url: BASE + "9Potenz/ExponeSinusKosinu" }],
            videos: [
              { id: "v2_328", ch: "9.2", src: "HMK", title: "Komplexe Exponentialfunktion via Exponentialreihe", url: "https://www.hm-kompakt.de/video?watch=328" },
              { id: "v2_67999", ch: "9.2", src: "TIB", title: "Ausführlich zur Exponentialfunktion & Funktionalgleichung", url: "https://av.tib.eu/player/67999" },
              { id: "v2_330", ch: "9.2", src: "HMK", title: "Sinus- und Kosinusreihe", url: "https://www.hm-kompakt.de/video?watch=330" },
              { id: "v2_67912", ch: "9.2", src: "TIB", title: "Zusammenhang komplexe Exponentialfunktion & Winkelfunktionen", url: "https://av.tib.eu/player/67912" },
              { id: "v2_333", ch: "9.2", src: "HMK", title: "sinh- und cosh-Reihe", url: "https://www.hm-kompakt.de/video?watch=333" },
              { id: "v2_136", ch: "11.3", src: "HMK", title: "Sinus und Kosinus: Additionstheoreme", url: "https://www.hm-kompakt.de/video?watch=136" }
            ]
          },
          {
            id: "t24_extra", isExtra: true,
            name: "Ergänzende Videos Kap. 8.3: Produkt & Umordnung von Reihen",
            courses: [{ label: "Kap. 8.3", url: BASE + "8Reihen/ProdukVonReihen" }],
            videos: [
              { id: "v2_325", ch: "8.3", src: "HMK", title: "Umordnung absolut konvergenter Reihen (HM-Kompakt)", url: "https://www.hm-kompakt.de/video?watch=325" },
              { id: "v2_67943", ch: "8.3", src: "TIB", title: "Umordnung von Reihen (TIB AV)", url: "https://av.tib.eu/player/67943" },
              { id: "v2_68016", ch: "8.3", src: "TIB", title: "Cauchy-Produkt & Funktionalgleichung der Exponentialreihe", url: "https://av.tib.eu/player/68016" }
            ]
          }
        ]
      },
      {
        id: "zp25", short: "ZP 2.5", topic: "Stetigkeit", chapters: "Kap. 10–11",
        title: "Zwischenprüfung 2.5: Stetigkeit (Kapitel 10 + 11)",
        tasks: [
          {
            id: "t25_1",
            name: "Aufgabe 1 – Grenzwerte von Funktionen (x → ±∞, einseitige Grenzwerte)",
            url: BASE + "Zwisch/StetigKap1011/Aufgab1",
            courses: [{ label: "Kap. 10.1", url: BASE + "10Stetig/FolgenVonFunkti" }],
            videos: [
              { id: "v2_400", ch: "10.1", src: "HMK", title: "Grenzwert einer Funktion", url: "https://www.hm-kompakt.de/video?watch=400" },
              { id: "v2_68068", ch: "10.1", src: "TIB", title: "Grenzwerte von Funktionen anhand verschiedener Beispiele", url: "https://av.tib.eu/media/68068" },
              { id: "v2_67895", ch: "10.1", src: "TIB", title: "Links- und rechtsseitige Grenzwerte", url: "https://av.tib.eu/player/67895" }
            ]
          },
          {
            id: "t25_2",
            name: "Aufgabe 2 – Grenzwerte verketteter Funktionen g(f(x)) und f(g(x))",
            url: BASE + "Zwisch/StetigKap1011/Aufgab2",
            courses: [
              { label: "Kap. 10.1", url: BASE + "10Stetig/FolgenVonFunkti" },
              { label: "Kap. 10.2", url: BASE + "10Stetig/Stetig/1" }
            ],
            note: "Nutzt die Grenzwert-Videos aus Aufgabe 1 und Stetigkeits-Videos aus Aufgabe 4."
          },
          {
            id: "t25_3",
            name: "Aufgabe 3 – Definitionsbereich, Polstellen/Nullstellen einer gebrochen-rationalen Funktion",
            url: BASE + "Zwisch/StetigKap1011/Aufgab3",
            courses: [
              { label: "Kap. 10.3", url: BASE + "10Stetig/StetigElemenFunkti/1" },
              { label: "Kap. 10.4", url: BASE + "10Stetig/Asympt" }
            ],
            note: "Kapitel 10.3 & 10.4 enthalten keine eigenen Videos (Wiederholung aus Teil 1 Kap. 3.2)."
          },
          {
            id: "t25_4",
            name: "Aufgabe 4 – Parameter a, b für Stetigkeit einer abschnittsweise definierten Funktion auf ℝ",
            url: BASE + "Zwisch/StetigKap1011/Proble4",
            courses: [{ label: "Kap. 10.2", url: BASE + "10Stetig/Stetig/1" }],
            videos: [
              { id: "v2_67834", ch: "10.2", src: "TIB", title: "Folgenkriterium für Stetigkeit mit vielen Beispielen", url: "https://av.tib.eu/player/67834" },
              { id: "v2_67883", ch: "10.2", src: "TIB", title: "Unstetigkeit der Dirichlet'schen Sprungfunktion", url: "https://av.tib.eu/player/67883" },
              { id: "v2_407", ch: "10.2", src: "HMK", title: "Anschauliche Erläuterung des Stetigkeitsbegriffs an Beispielen", url: "https://www.hm-kompakt.de/video?watch=407" },
              { id: "v2_68110", ch: "10.2", src: "TIB", title: "Links- und rechtsseitige Stetigkeit / komplexe Funktionen", url: "https://av.tib.eu/player/68110" }
            ]
          },
          {
            id: "t25_5",
            name: "Aufgabe 5 – Gebrochen-rationale Funktion aus Pol- und Nullstellen konstruieren",
            url: BASE + "Zwisch/StetigKap1011/Aufgab5",
            courses: [{ label: "Kap. 10.4", url: BASE + "10Stetig/Asympt" }],
            note: "Nutzt Eigenschaften rationaler Funktionen & einseitige Grenzwerte (Aufgabe 1)."
          },
          {
            id: "t25_6",
            name: "Aufgabe 6 – Infimum & Supremum (bzw. Min/Max) von W_f für f(x) = 4·exp(−x²−10x)",
            url: BASE + "Zwisch/StetigKap1011/Aufgab6",
            courses: [
              { label: "Kap. 11.1", url: BASE + "11EigensStetigFunkti/SaetzeZuStetigFunkti" },
              { label: "Kap. 11.2", url: BASE + "11EigensStetigFunkti/ExponeLogari" }
            ],
            videos: [
              { id: "v2_67974", ch: "11.1", src: "TIB", title: "Vorzeichenerhaltung / lokales Funktionsverhalten", url: "https://av.tib.eu/player/67974" },
              { id: "v2_67930", ch: "11.1", src: "TIB", title: "Zwischenwertsatz / Min & Max auf kompakten Intervallen", url: "https://av.tib.eu/player/67930" },
              { id: "v2_65762", ch: "11.2", src: "TIB", title: "Natürlicher Logarithmus als Umkehrfunktion + Beispiele", url: "https://av.tib.eu/player/65762" }
            ]
          },
          {
            id: "t25_7",
            name: "Aufgabe 7 – Parameter c für unendlich viele Nullstellen von cos(2πx)+c & kleinste Nullstelle",
            url: BASE + "Zwisch/StetigKap1011/Aufgab7",
            courses: [{ label: "Kap. 11.1", url: BASE + "11EigensStetigFunkti/SaetzeZuStetigFunkti" }],
            note: "Nutzt den Zwischenwertsatz (Video 67930 aus Aufgabe 6)."
          },
          {
            id: "t25_8",
            name: "Aufgabe 8 – ε-δ-Kriterium der Stetigkeit (größtes δ_max in Abhängigkeit von ε)",
            url: BASE + "Zwisch/StetigKap1011/Aufgab8",
            courses: [{ label: "Kap. 10.2", url: BASE + "10Stetig/Stetig/1" }],
            note: "Nutzt die Stetigkeits-Videos aus Aufgabe 4."
          }
        ]
      },
      {
        id: "zp26", short: "ZP 2.6", topic: "Komplexe Zahlen", chapters: "Kap. 3 & 11",
        title: "Zwischenprüfung 2.6: Komplexe Zahlen (Kapitel 3 + 11)",
        tasks: [
          {
            id: "t26_1",
            name: "Aufgabe 1 – Grundrechenarten in ℂ (Im, Summe, Produkt, Konjugation, Betrag, Inverses, Quotient)",
            url: BASE + "Zwisch/KompleZahlenKap311/Aufgab1",
            courses: [
              { label: "Kap. 3.1", url: BASE + "3KompleZahlen/Einfue" },
              { label: "Kap. 3.2", url: BASE + "3KompleZahlen/GeometAnscha" }
            ],
            videos: [
              { id: "v2_200", ch: "3.1", src: "HMK", title: "Addition & Multiplikation komplexer Zahlen (Video 1)", url: "https://www.hm-kompakt.de/video?watch=200" },
              { id: "v2_203", ch: "3.1", src: "HMK", title: "Addition & Multiplikation komplexer Zahlen (Video 2)", url: "https://www.hm-kompakt.de/video?watch=203" },
              { id: "v2_206", ch: "3.1", src: "HMK", title: "Addition & Multiplikation komplexer Zahlen (Video 3)", url: "https://www.hm-kompakt.de/video?watch=206" },
              { id: "v2_67898", ch: "3.1", src: "TIB", title: "Zusammenfassung Einführung komplexe Zahlen", url: "https://av.tib.eu/player/67898" },
              { id: "v2_205", ch: "3.2", src: "HMK", title: "Betrag komplexer Zahlen anhand kurzer Beispiele", url: "https://www.hm-kompakt.de/video?watch=205" },
              { id: "v2_68102", ch: "3.2", src: "TIB", title: "Konjugation und Betrag komplexer Zahlen", url: "https://av.tib.eu/player/68102" }
            ]
          },
          {
            id: "t26_2",
            name: "Aufgabe 2 – Komplexe Nullstellen eines quadratischen Polynoms in Form a + ib",
            url: BASE + "Zwisch/KompleZahlenKap311/Aufgab2",
            courses: [
              { label: "Kap. 3.3", url: BASE + "3KompleZahlen/NullstVonPolyno" },
              { label: "Kap. 11.4", url: BASE + "11EigensStetigFunkti/PolardKompleWurzel" }
            ],
            videos: [
              { id: "v2_68044", ch: "3.3", src: "TIB", title: "Nullstellen von Polynomen / Fundamentalsatz der Algebra", url: "https://av.tib.eu/player/68044" },
              { id: "v2_212", ch: "11.4", src: "HMK", title: "Fundamentalsatz der Algebra (HM-Kompakt)", url: "https://www.hm-kompakt.de/video?watch=212" }
            ]
          },
          {
            id: "t26_3",
            name: "Aufgabe 3 – Polarkoordinaten r·exp(iφ), Inverses w⁻¹ & Potenzen w³ sowie a + ib",
            url: BASE + "Zwisch/KompleZahlenKap311/Aufgab3",
            courses: [
              { label: "Kap. 3.2", url: BASE + "3KompleZahlen/GeometAnscha" },
              { label: "Kap. 11.4", url: BASE + "11EigensStetigFunkti/PolardKompleWurzel" }
            ],
            videos: [
              { id: "v2_67978", ch: "3.2", src: "TIB", title: "Zusammenfassung zu Polarkoordinaten", url: "https://av.tib.eu/player/67978" },
              { id: "v2_67941", ch: "11.4", src: "TIB", title: "Polardarstellung, n-te Einheitswurzeln & Potenzgesetze in ℂ", url: "https://av.tib.eu/player/67941" }
            ]
          },
          {
            id: "t26_4",
            name: "Aufgabe 4 – Komplexe Summe ∑_{k=1}^{11} (−1 − i)^k berechnen",
            url: BASE + "Zwisch/KompleZahlenKap311/Aufgab4",
            courses: [{ label: "Kap. 11.4", url: BASE + "11EigensStetigFunkti/PolardKompleWurzel" }],
            note: "Nutzt Polardarstellung & de Moivre / geometrische Summe (Video 67941 aus Aufgabe 3)."
          }
        ]
      }
    ]
  };
})();
