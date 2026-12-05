window.HM4MINT = window.HM4MINT || {};
window.HM4MINT.parts = window.HM4MINT.parts || {};

(function () {
  const BASE = "https://hm4mint.nrw/hm1/link/HoeherMathem1/Teil1Grundl/";

  window.HM4MINT.parts.part1 = {
    id: "part1",
    short: "Teil 1",
    title: "Teil 1: Grundlagen der Mathematik",
    subtitle: "Kapitel 1–12 · Zwischenprüfungen 1.1–1.6",
    thresholdPct: 80,
    overviewUrl: BASE + "Zwisch/Gen",
    zps: [
      {
        id: "zp11", short: "ZP 1.1", topic: "Rechengrundlagen", chapters: "Kap. 1",
        title: "Zwischenprüfung 1.1: Rechengrundlagen (Kapitel 1)",
        tasks: [
          {
            id: "t11_1",
            name: "Aufgabe 1 – Mengenoperationen (M ∩ N, M \\ P) & Venn-Diagramm",
            url: BASE + "Zwisch/RechenKap1/Aufgab1",
            courses: [{ label: "Kap. 1.1", url: BASE + "1Rechen/MengenZahlen" }],
            videos: [
              { id: "v_68094", ch: "1.1", src: "TIB", title: "Mengen – Beschreibung & Verwendung in der Mathematik", url: "https://av.tib.eu/player/68094" },
              { id: "v_67948", ch: "1.1", src: "TIB", title: "Mengenrelationen und Mengenoperationen (Venn-Diagramme)", url: "https://av.tib.eu/player/67948" }
            ]
          },
          {
            id: "t11_2",
            name: "Aufgabe 2 – Termumformungen mit Summen- (∑) und Produktzeichen (∏)",
            url: BASE + "Zwisch/RechenKap1/Aufgab2",
            courses: [{ label: "Kap. 1.2", url: BASE + "1Rechen/ElemenRechneTermum" }],
            videos: [
              { id: "v_68011", ch: "1.2", src: "TIB", title: "Summen- und Produktzeichen (∑ / ∏)", url: "https://av.tib.eu/player/68011" }
            ]
          },
          {
            id: "t11_3",
            name: "Aufgabe 3 – Textaufgabe zu linearem Gleichungssystem (3 Personen)",
            url: BASE + "Zwisch/RechenKap1/Aufgab3",
            courses: [{ label: "Kap. 1.5", url: BASE + "1Rechen/LoesenElemenGleichGleich" }],
            videos: [
              { id: "v_68023", ch: "1.5", src: "TIB", title: "Lineare Gleichungssysteme: genau eine, keine oder unendlich viele Lösungen", url: "https://av.tib.eu/player/68023" }
            ]
          },
          {
            id: "t11_4",
            name: "Aufgabe 4 – Lineare Gleichung & quadratische Gleichung über Linearfaktoren",
            url: BASE + "Zwisch/RechenKap1/Aufgab4",
            courses: [{ label: "Kap. 1.5", url: BASE + "1Rechen/LoesenElemenGleichGleich" }],
            videos: [
              { id: "v_68048", ch: "1.5", src: "TIB", title: "Grundmenge bei der Bestimmung der Lösungsmenge einer Gleichung", url: "https://av.tib.eu/player/68048" },
              { id: "v_67936", ch: "1.5", src: "TIB", title: "Lineare Gleichungen (Sonderfälle: Koeffizient 0, Grundmenge)", url: "https://av.tib.eu/player/67936" },
              { id: "v_67990", ch: "1.5", src: "TIB", title: "Herleitung und Verwendung der p-q-Formel", url: "https://av.tib.eu/player/67990" },
              { id: "v_67966", ch: "1.5", src: "TIB", title: "Faktorisierung / Zerlegung quadratischer Gleichungen in Linearfaktoren", url: "https://av.tib.eu/player/67966" }
            ]
          },
          {
            id: "t11_5",
            name: "Aufgabe 5 – Quadratische Ungleichung in Normalform & Lösungsmenge",
            url: BASE + "Zwisch/RechenKap1/Aufgab5",
            courses: [{ label: "Kap. 1.5", url: BASE + "1Rechen/LoesenElemenGleichGleich" }],
            note: "Nutzt direkt die Videos aus Aufgabe 4 (p-q-Formel, Linearfaktoren, Grundmenge)."
          },
          {
            id: "t11_6",
            name: "Aufgabe 6 – Bruchrechnung (Doppelbruch), Wurzelterme & Bruchterm kürzen",
            url: BASE + "Zwisch/RechenKap1/Aufgab6",
            courses: [{ label: "Kap. 1.3", url: BASE + "1Rechen/RechneMitBruechBrucht" }],
            videos: [
              { id: "v_68220", ch: "1.3", src: "TIB", title: "Bruchrechenregeln (Auffrischung Teil 1)", url: "https://av.tib.eu/player/68220" },
              { id: "v_68096", ch: "1.3", src: "TIB", title: "Bruchrechenregeln (Auffrischung/Vertiefung Teil 2)", url: "https://av.tib.eu/player/68096" }
            ]
          },
          {
            id: "t11_7",
            name: "Aufgabe 7 – Aussagenlogik (Implikation/Äquivalenz & Wahrheitstafel)",
            url: BASE + "Zwisch/RechenKap1/Aufgab7",
            courses: [{ label: "Kap. 1.4", url: BASE + "1Rechen/AussagAequiv" }],
            videos: [
              { id: "v_67929", ch: "1.4", src: "TIB", title: "Mathematische Aussagen, logische Verknüpfung & Bewertung", url: "https://av.tib.eu/player/67929" },
              { id: "v_68000", ch: "1.4", src: "TIB", title: "Elementare Formeln & Wahrheitstafeln mit Beispielen", url: "https://av.tib.eu/player/68000" },
              { id: "v_67865", ch: "1.4", src: "TIB", title: "Klammersetzung & Reihenfolge bei logischen Verknüpfungen", url: "https://av.tib.eu/player/67865" },
              { id: "v_68139", ch: "1.4", src: "TIB", title: "Kontradiktion / A ∧ (¬A)", url: "https://av.tib.eu/player/68139" },
              { id: "v_68024", ch: "1.4", src: "TIB", title: "Anwendungsbeispiel zur Aussagenlogik im Alltag", url: "https://av.tib.eu/player/68024" },
              { id: "v_66044", ch: "1.4", src: "TIB", title: "Definition der Implikation (⇒) und Beispiele", url: "https://av.tib.eu/player/66044" },
              { id: "v_67851", ch: "1.4", src: "TIB", title: "Äquivalenz von Aussageformen (⇔) und Beispiele", url: "https://av.tib.eu/player/67851" },
              { id: "v_68057", ch: "1.4", src: "TIB", title: "Detailliertes Beispiel zu Äquivalenzumformungen/Logik", url: "https://av.tib.eu/player/68057" }
            ]
          },
          {
            id: "t11_8",
            name: "Aufgabe 8 – Lineares 2×2-Gleichungssystem lösen",
            url: BASE + "Zwisch/RechenKap1/Aufgab8",
            courses: [{ label: "Kap. 1.5", url: BASE + "1Rechen/LoesenElemenGleichGleich" }],
            note: "Nutzt das Video aus Aufgabe 3 (Lineare Gleichungssysteme)."
          }
        ]
      },
      {
        id: "zp12", short: "ZP 1.2", topic: "Funktionen 1", chapters: "Kap. 2–3",
        title: "Zwischenprüfung 1.2: Funktionen 1 (Kapitel 2 + 3)",
        tasks: [
          {
            id: "t12_1",
            name: "Aufgabe 1 – Geradengleichung (parallel, aus Graph ablesen, orthogonal)",
            url: BASE + "Zwisch/Funkti1Kap23/Proble1",
            courses: [
              { label: "Kap. 2.1", url: BASE + "2EinfacFunkti/LinearReelleFunkti" },
              { label: "Kap. 2.2", url: BASE + "2EinfacFunkti/DarsteVonGerade" }
            ],
            videos: [
              { id: "v_101", ch: "2.1", src: "HMK", title: "Parameter und Lage einer Geraden im ℝ²", url: "https://www.hm-kompakt.de/video?watch=101" },
              { id: "v_101lsg", ch: "2.1", src: "HMK", title: "Lösung der Abschlussfrage aus Video 101", url: "https://www.hm-kompakt.de/video?watch=101lsg" },
              { id: "v_103", ch: "2.2", src: "HMK", title: "Geradengleichung durch 2 vorgegebene Punkte", url: "https://www.hm-kompakt.de/video?watch=103" },
              { id: "v_103lsg", ch: "2.2", src: "HMK", title: "Lösung der Abschlussfrage aus Video 103", url: "https://www.hm-kompakt.de/video?watch=103lsg" },
              { id: "v_104", ch: "2.2", src: "HMK", title: "Punktsteigungsform y = m(x − xp) + yp", url: "https://www.hm-kompakt.de/video?watch=104" },
              { id: "v_104lsg", ch: "2.2", src: "HMK", title: "Lösung der Abschlussfrage aus Video 104", url: "https://www.hm-kompakt.de/video?watch=104lsg" }
            ]
          },
          {
            id: "t12_2",
            name: "Aufgabe 2 – Funktionsvorschrift einer Parabel aus Graph ablesen",
            url: BASE + "Zwisch/Funkti1Kap23/Aufgab2",
            courses: [{ label: "Kap. 2.3", url: BASE + "2EinfacFunkti/QuadraFunktiParabe" }],
            videos: [
              { id: "v_105", ch: "2.3", src: "HMK", title: "Anschauliche Einführung in quadratische Funktionen", url: "https://www.hm-kompakt.de/video?watch=105" },
              { id: "v_112", ch: "2.3", src: "HMK", title: "Festlegung einer Parabel / faktorisierte Form (Erklärung)", url: "https://www.hm-kompakt.de/video?watch=112" },
              { id: "v_112lsg", ch: "2.3", src: "HMK", title: "Festlegung einer Parabel / faktorisierte Form (Lösung)", url: "https://www.hm-kompakt.de/video?watch=112lsg" }
            ]
          },
          {
            id: "t12_3",
            name: "Aufgabe 3 – Quadratische Funktion (Nullstelle, Linearfaktoren, Scheitelpunktform)",
            url: BASE + "Zwisch/Funkti1Kap23/Aufgab3",
            courses: [{ label: "Kap. 2.3", url: BASE + "2EinfacFunkti/QuadraFunktiParabe" }],
            videos: [
              { id: "v_67821", ch: "2.3", src: "TIB", title: "Nullstellenbestimmung einer Parabel & Lage im Koordinatensystem", url: "https://av.tib.eu/player/67821" },
              { id: "v_107", ch: "2.3", src: "HMK", title: "Überführung in Scheitelpunktform (a = 1)", url: "https://www.hm-kompakt.de/video?watch=107" },
              { id: "v_107lsg", ch: "2.3", src: "HMK", title: "Überführung in Scheitelpunktform (a = 1, Lösung)", url: "https://www.hm-kompakt.de/video?watch=107lsg" },
              { id: "v_108", ch: "2.3", src: "HMK", title: "Überführung in Scheitelpunktform (a ≠ 1)", url: "https://www.hm-kompakt.de/video?watch=108" },
              { id: "v_108lsg", ch: "2.3", src: "HMK", title: "Überführung in Scheitelpunktform (a ≠ 1, Lösung)", url: "https://www.hm-kompakt.de/video?watch=108lsg" }
            ]
          },
          {
            id: "t12_4",
            name: "Aufgabe 4 – Textaufgabe Parabel & Gerade (Flugbahn eines Balls + Schnitt/Rampe)",
            url: BASE + "Zwisch/Funkti1Kap23/Aufgab4",
            courses: [{ label: "Kap. 2.3", url: BASE + "2EinfacFunkti/QuadraFunktiParabe" }],
            note: "Kombiniert die Videos aus Aufgabe 1–3 zu Geraden und Parabeln."
          },
          {
            id: "t12_5",
            name: "Aufgabe 5 – Kubisches Polynom (Nullstellenmenge & Polynomgraphen / x → ±∞)",
            url: BASE + "Zwisch/Funkti1Kap23/Aufgab5",
            courses: [
              { label: "Kap. 3.1", url: BASE + "3PolynoRationFunkti/Polyno" },
              { label: "Kap. 3.2", url: BASE + "3PolynoRationFunkti/PolynoRationFunkti" }
            ],
            videos: [
              { id: "v_114", ch: "3.1", src: "HMK", title: "Definition von Polynomen, Nullpolynom & Grad", url: "https://www.hm-kompakt.de/video?watch=114" },
              { id: "v_117", ch: "3.1", src: "HMK", title: "Nullstellen & Abspalten von Linearfaktoren", url: "https://www.hm-kompakt.de/video?watch=117" },
              { id: "v_67958", ch: "3.1", src: "TIB", title: "Polynome – Zusammenfassung", url: "https://av.tib.eu/player/67958" },
              { id: "v_67980", ch: "3.2", src: "TIB", title: "Polynomdivision – Einführung/Grundlagen", url: "https://av.tib.eu/player/67980" },
              { id: "v_68034", ch: "3.2", src: "TIB", title: "Polynomdivision – ausführlich durchgerechnetes Beispiel", url: "https://av.tib.eu/player/68034" },
              { id: "v_68079", ch: "3.2", src: "TIB", title: "Horner-Schema", url: "https://av.tib.eu/player/68079" }
            ]
          },
          {
            id: "t12_6",
            name: "Aufgabe 6 – Gebrochen rationale Funktion (Parameter aus Graph, Polynomdivision)",
            url: BASE + "Zwisch/Funkti1Kap23/Proble6",
            courses: [{ label: "Kap. 3.2", url: BASE + "3PolynoRationFunkti/PolynoRationFunkti" }],
            videos: [
              { id: "v_121", ch: "3.2", src: "HMK", title: "Gebrochen rationale Funktionen (echt gebrochen rational)", url: "https://www.hm-kompakt.de/video?watch=121" }
            ],
            note: "Zusätzlich Polynomdivision (Videos aus Aufgabe 5)."
          }
        ]
      },
      {
        id: "zp13", short: "ZP 1.3", topic: "Funktionen 2", chapters: "Kap. 4–5",
        title: "Zwischenprüfung 1.3: Funktionen 2 (Kapitel 4 + 5)",
        tasks: [
          {
            id: "t13_1",
            name: "Aufgabe 1 – Definitionsbereiche von Wurzel- und Logarithmusfunktionen",
            url: BASE + "Zwisch/Funkti2Kap45/Aufgab1",
            courses: [
              { label: "Kap. 4.1", url: BASE + "4WeiterElemenFunkti/Wurzel" },
              { label: "Kap. 4.4", url: BASE + "4WeiterElemenFunkti/Logari" }
            ],
            videos: [
              { id: "v_150", ch: "4.1", src: "HMK", title: "n-te Wurzelfunktion", url: "https://www.hm-kompakt.de/video?watch=150" },
              { id: "v_68002", ch: "4.4", src: "TIB", title: "Natürlicher Logarithmus", url: "https://av.tib.eu/player/68002" }
            ]
          },
          {
            id: "t13_2",
            name: "Aufgabe 2 – Exponential- und Logarithmusterm vereinfachen",
            url: BASE + "Zwisch/Funkti2Kap45/Aufgab2",
            courses: [
              { label: "Kap. 4.2", url: BASE + "4WeiterElemenFunkti/Potenz" },
              { label: "Kap. 4.4", url: BASE + "4WeiterElemenFunkti/Logari" }
            ],
            videos: [
              { id: "v_140", ch: "4.2", src: "HMK", title: "Potenzgesetze", url: "https://www.hm-kompakt.de/video?watch=140" },
              { id: "v_153", ch: "4.4", src: "HMK", title: "Logarithmengesetze", url: "https://www.hm-kompakt.de/video?watch=153" }
            ]
          },
          {
            id: "t13_3",
            name: "Aufgabe 3 – Logarithmische Gleichung lösen (lg(x⁴) + lg(x) = 9)",
            url: BASE + "Zwisch/Funkti2Kap45/Aufgab3",
            courses: [{ label: "Kap. 4.4", url: BASE + "4WeiterElemenFunkti/Logari" }],
            videos: [
              { id: "v_152", ch: "4.4", src: "HMK", title: "Umgang mit dem Logarithmus zur Basis a", url: "https://www.hm-kompakt.de/video?watch=152" }
            ],
            note: "Zusätzlich Logarithmengesetze aus Aufgabe 2."
          },
          {
            id: "t13_4",
            name: "Aufgabe 4 – Exponentieller / radioaktiver Zerfall (f(t) = c · e^(αt))",
            url: BASE + "Zwisch/Funkti2Kap45/Aufgab4",
            courses: [{ label: "Kap. 4.3", url: BASE + "4WeiterElemenFunkti/Expone" }],
            videos: [
              { id: "v_141", ch: "4.3", src: "HMK", title: "Exponentialfunktionen (Basis a > 0)", url: "https://www.hm-kompakt.de/video?watch=141" },
              { id: "v_68091", ch: "4.3", src: "TIB", title: "Exponentialfunktionen – Ergänzung", url: "https://av.tib.eu/player/68091" }
            ]
          },
          {
            id: "t13_5",
            name: "Aufgabe 5 – Größtes Definitions-/Vorzeichenintervall der Tangensfunktion (tan(x) ≥ 0)",
            url: BASE + "Zwisch/Funkti2Kap45/Aufgab5",
            courses: [
              { label: "Kap. 5.2", url: BASE + "5TrigonFunkti/GradmaBogenm" },
              { label: "Kap. 5.3", url: BASE + "5TrigonFunkti/TrigonFunkti" }
            ],
            videos: [
              { id: "v_68143", ch: "5.2", src: "TIB", title: "Gradmaß und Bogenmaß mit Beispielen (Video 1)", url: "https://av.tib.eu/player/68143" },
              { id: "v_128", ch: "5.2", src: "HMK", title: "Gradmaß und Bogenmaß mit Beispielen (Video 2)", url: "https://www.hm-kompakt.de/video?watch=128" },
              { id: "v_132", ch: "5.3", src: "HMK", title: "Ausführliche Erklärung der Tangensfunktion", url: "https://www.hm-kompakt.de/video?watch=132" }
            ]
          },
          {
            id: "t13_6",
            name: "Aufgabe 6 – Funktionsterme zweier trigonometrischer Graphen bestimmen",
            url: BASE + "Zwisch/Funkti2Kap45/Aufgab6",
            courses: [{ label: "Kap. 5.3", url: BASE + "5TrigonFunkti/TrigonFunkti" }],
            videos: [
              { id: "v_129", ch: "5.3", src: "HMK", title: "Sinus und Kosinus am Einheitskreis", url: "https://www.hm-kompakt.de/video?watch=129" },
              { id: "v_131", ch: "5.3", src: "HMK", title: "Verläufe der Funktionsgraphen von Sinus und Kosinus", url: "https://www.hm-kompakt.de/video?watch=131" },
              { id: "v_134", ch: "5.3", src: "HMK", title: "Symmetrieverhalten von Sinus und Kosinus", url: "https://www.hm-kompakt.de/video?watch=134" }
            ]
          },
          {
            id: "t13_7",
            name: "Aufgabe 7 – Anwendungsaufgabe Trigonometrie (Höhe eines Berggipfels)",
            url: BASE + "Zwisch/Funkti2Kap45/Aufgab7",
            courses: [{ label: "Kap. 5.1", url: BASE + "5TrigonFunkti/TrigonImDreiec" }],
            videos: [
              { id: "v_127", ch: "5.1", src: "HMK", title: "Sinus, Kosinus und Tangens am rechtwinkligen Dreieck", url: "https://www.hm-kompakt.de/video?watch=127" },
              { id: "v_67969", ch: "5.1", src: "TIB", title: "Zusammenfassung Trigonometrie im Dreieck", url: "https://av.tib.eu/media/67969" }
            ]
          },
          {
            id: "t13_8",
            name: "Aufgabe 8 – Trigonometrische Identitäten prüfen (äquivalent zu −tan²(x))",
            url: BASE + "Zwisch/Funkti2Kap45/Aufgab8",
            courses: [{ label: "Kap. 5.3", url: BASE + "5TrigonFunkti/TrigonFunkti" }],
            videos: [
              { id: "v_135", ch: "5.3", src: "HMK", title: "Eigenschaften auf dem Einheitskreis ((cos x; sin x))", url: "https://www.hm-kompakt.de/video?watch=135" },
              { id: "v_68106", ch: "5.3", src: "TIB", title: "Zusammenfassung allgemeine trigonometrische Funktionen", url: "https://av.tib.eu/player/68106" }
            ]
          }
        ]
      },
      {
        id: "zp14", short: "ZP 1.4", topic: "Diff. & Integral", chapters: "Kap. 6–7",
        title: "Zwischenprüfung 1.4: Differential- und Integralrechnung (Kapitel 6 + 7)",
        tasks: [
          {
            id: "t14_1",
            name: "Aufgabe 1 – Gegebener Ableitung f'(x) den passenden Graphen f zuordnen",
            url: BASE + "Zwisch/DifferIntegrKap67/Aufgab1",
            courses: [
              { label: "Kap. 6.1", url: BASE + "6Differ/AbleitAbleit" },
              { label: "Kap. 6.3", url: BASE + "6Differ/MonotoExtrem" }
            ],
            videos: [
              { id: "v_67938", ch: "6.1", src: "TIB", title: "Einführung in die Differentiation und Beispiele", url: "https://av.tib.eu/player/67938" },
              { id: "v_520", ch: "6.3", src: "HMK", title: "Monotonieverhalten und erste Ableitung", url: "https://www.hm-kompakt.de/video?watch=520" }
            ]
          },
          {
            id: "t14_2",
            name: "Aufgabe 2 – Ableitungsfunktionen berechnen (Produkt-, Ketten- & Quotientenregel)",
            url: BASE + "Zwisch/DifferIntegrKap67/Aufgab2",
            courses: [{ label: "Kap. 6.2", url: BASE + "6Differ/Ketten" }],
            videos: [
              { id: "v_513", ch: "6.2", src: "HMK", title: "Kettenregel (f ∘ g)'(x) = f'(g(x)) · g'(x)", url: "https://www.hm-kompakt.de/video?watch=513" }
            ],
            note: "Zusätzlich Einführung Differentiation (Video aus Aufgabe 1)."
          },
          {
            id: "t14_3",
            name: "Aufgabe 3 – Kurvendiskussion mit exp(x) (Minimum, Wendestelle, Tangentensteigung)",
            url: BASE + "Zwisch/DifferIntegrKap67/Aufgab3",
            courses: [
              { label: "Kap. 6.3", url: BASE + "6Differ/MonotoExtrem" },
              { label: "Kap. 6.4", url: BASE + "6Differ/Kurven" }
            ],
            videos: [
              { id: "v_521", ch: "6.3", src: "HMK", title: "Lokale und globale Extremstellen / Extrema", url: "https://www.hm-kompakt.de/video?watch=521" },
              { id: "v_522", ch: "6.3", src: "HMK", title: "Notwendige Bedingung für Extremstellen (f'(x) = 0)", url: "https://www.hm-kompakt.de/video?watch=522" },
              { id: "v_523", ch: "6.3", src: "HMK", title: "Hinreichende Bedingungen für lokale Extremstellen (Video 1)", url: "https://www.hm-kompakt.de/video?watch=523" },
              { id: "v_524", ch: "6.3", src: "HMK", title: "Hinreichende Bedingungen für lokale Extremstellen (Video 2)", url: "https://www.hm-kompakt.de/video?watch=524" },
              { id: "v_525", ch: "6.4", src: "HMK", title: "Wendestellen und Wendepunkte / Kurvendiskussion", url: "https://www.hm-kompakt.de/video?watch=525" }
            ]
          },
          {
            id: "t14_4",
            name: "Aufgabe 4 – Stammfunktionen zu Verkettungen, trig. & Potenzfunktionen finden",
            url: BASE + "Zwisch/DifferIntegrKap67/Aufgab4",
            courses: [{ label: "Kap. 7.2", url: BASE + "7Integr/Stammf" }],
            videos: [
              { id: "v_615", ch: "7.2", src: "HMK", title: "Stammfunktionen & Hauptsatz", url: "https://www.hm-kompakt.de/video?watch=615" },
              { id: "v_67861", ch: "7.1/7.2", src: "TIB", title: "Grundeigenschaften & Hauptsatz der Differential- und Integralrechnung", url: "https://av.tib.eu/player/67861" }
            ]
          },
          {
            id: "t14_5",
            name: "Aufgabe 5 – Bestimmtes Integral berechnen & obere Integralgrenze b bestimmen",
            url: BASE + "Zwisch/DifferIntegrKap67/Aufgab5",
            courses: [{ label: "Kap. 7.1", url: BASE + "7Integr/DefiniEigensDesIntegr" }],
            videos: [
              { id: "v_613", ch: "7.1", src: "HMK", title: "Ausnutzung von Symmetrien von Funktionen bei Integralen", url: "https://www.hm-kompakt.de/video?watch=613" }
            ],
            note: "Zusätzlich Stammfunktionen & Hauptsatz (Videos aus Aufgabe 4)."
          },
          {
            id: "t14_6",
            name: "Aufgabe 6 – Schnittstellen zweier Funktionsgraphen & eingeschlossener Flächeninhalt",
            url: BASE + "Zwisch/DifferIntegrKap67/Proble6",
            courses: [{ label: "Kap. 7.3", url: BASE + "7Integr/BerechVonIntegrFlaech" }],
            note: "Kapitel 7.3 hat keine separaten Videos – nutzt die Integral-Videos aus Aufgabe 4 und 5."
          }
        ]
      },
      {
        id: "zp15", short: "ZP 1.5", topic: "Geometrie", chapters: "Kap. 8–10",
        title: "Zwischenprüfung 1.5: Geometrie (Kapitel 8 + 9 + 10)",
        tasks: [
          {
            id: "t15_1",
            name: "Aufgabe 1 – Komponenten einer Linearkombination & Unbekannte in Vektorgleichung",
            url: BASE + "Zwisch/GeometKap8910/Aufgab1",
            courses: [
              { label: "Kap. 8.1", url: BASE + "8Vektor/VektorImAnscha" },
              { label: "Kap. 8.2", url: BASE + "8Vektor/RechenLinear" }
            ],
            videos: [
              { id: "v_700", ch: "8.1", src: "HMK", title: "Definition von Vektoren und Vektoraddition im ℝ²", url: "https://www.hm-kompakt.de/video?watch=700" },
              { id: "v_701", ch: "8.1", src: "HMK", title: "Skalarmultiplikation von Vektoren", url: "https://www.hm-kompakt.de/video?watch=701" },
              { id: "v_701lsg", ch: "8.1", src: "HMK", title: "Lösung zur Aufgabe aus Video 701", url: "https://www.hm-kompakt.de/video?watch=701lsg" },
              { id: "v_702", ch: "8.1", src: "HMK", title: "Verbindungsvektoren zwischen zwei Punkten im ℝⁿ", url: "https://www.hm-kompakt.de/video?watch=702" },
              { id: "v_702lsg", ch: "8.1", src: "HMK", title: "Lösung zur Aufgabe aus Video 702", url: "https://www.hm-kompakt.de/video?watch=702lsg" },
              { id: "v_705", ch: "8.2", src: "HMK", title: "Reeller Vektorraum & Rechenregeln", url: "https://www.hm-kompakt.de/video?watch=705" },
              { id: "v_706", ch: "8.2", src: "HMK", title: "Definition der Linearkombination im ℝ²", url: "https://www.hm-kompakt.de/video?watch=706" },
              { id: "v_706lsg", ch: "8.2", src: "HMK", title: "Lösung der Abschlussfrage aus Video 706", url: "https://www.hm-kompakt.de/video?watch=706lsg" }
            ]
          },
          {
            id: "t15_2",
            name: "Aufgabe 2 – Lineare Abhängigkeit im ℝ³ prüfen & als Linearkombination darstellen",
            url: BASE + "Zwisch/GeometKap8910/Aufgab2",
            courses: [
              { label: "Kap. 8.2", url: BASE + "8Vektor/RechenLinear" },
              { label: "Kap. 8.3", url: BASE + "8Vektor/ErzeugBasen" }
            ],
            videos: [
              { id: "v_708", ch: "8.2", src: "HMK", title: "Beispiel für eine Linearkombination im ℝ³", url: "https://www.hm-kompakt.de/video?watch=708" },
              { id: "v_710", ch: "8.3", src: "HMK", title: "Lineare Abhängigkeit und lineare Unabhängigkeit", url: "https://www.hm-kompakt.de/video?watch=710" }
            ]
          },
          {
            id: "t15_3",
            name: "Aufgabe 3 – Prüfen, ob drei Vektoren ein Erzeugendensystem / eine Basis des ℝ³ bilden",
            url: BASE + "Zwisch/GeometKap8910/Aufgab3",
            courses: [{ label: "Kap. 8.3", url: BASE + "8Vektor/ErzeugBasen" }],
            videos: [
              { id: "v_709", ch: "8.3", src: "HMK", title: "Erzeugendensystem", url: "https://www.hm-kompakt.de/video?watch=709" },
              { id: "v_711", ch: "8.3", src: "HMK", title: "Basis", url: "https://www.hm-kompakt.de/video?watch=711" }
            ]
          },
          {
            id: "t15_4",
            name: "Aufgabe 4 – Orthogonalität über Skalarprodukt (Parameter s) & Vektor normieren",
            url: BASE + "Zwisch/GeometKap8910/Aufgab4",
            courses: [
              { label: "Kap. 9.1", url: BASE + "9SkalarVektor/Skalar" },
              { label: "Kap. 9.2", url: BASE + "9SkalarVektor/LaengeVonVektor" },
              { label: "Kap. 9.3", url: BASE + "9SkalarVektor/WinkelZwischVektor" }
            ],
            videos: [
              { id: "v_712", ch: "9.1", src: "HMK", title: "Definition des Skalarprodukts", url: "https://www.hm-kompakt.de/video?watch=712" },
              { id: "v_713", ch: "9.1", src: "HMK", title: "Rechenregeln / Distributivgesetz für das Skalarprodukt", url: "https://www.hm-kompakt.de/video?watch=713" },
              { id: "v_69369", ch: "9.1", src: "TIB", title: "Definition & Eigenschaften des Skalarprodukts (Erläuterung)", url: "https://av.tib.eu/player/69369" },
              { id: "v_714", ch: "9.2", src: "HMK", title: "Länge (Norm) von Vektoren", url: "https://www.hm-kompakt.de/video?watch=714" },
              { id: "v_719", ch: "9.3", src: "HMK", title: "Orthogonalität von Vektoren (v • w = 0)", url: "https://www.hm-kompakt.de/video?watch=719" }
            ]
          },
          {
            id: "t15_5",
            name: "Aufgabe 5 – Vektorprodukt (unbekannte Komponenten) & Flächeninhalt eines Dreiecks",
            url: BASE + "Zwisch/GeometKap8910/Aufgab5",
            courses: [{ label: "Kap. 9.4", url: BASE + "9SkalarVektor/Vektor" }],
            videos: [
              { id: "v_720", ch: "9.4", src: "HMK", title: "Definition und Berechnung des Kreuz-/Vektorprodukts", url: "https://www.hm-kompakt.de/video?watch=720" },
              { id: "v_723", ch: "9.4", src: "HMK", title: "Geometrische Bedeutung / Betrag ||v × w|| (Video 1)", url: "https://www.hm-kompakt.de/video?watch=723" },
              { id: "v_724", ch: "9.4", src: "HMK", title: "Geometrische Bedeutung / Betrag des Vektorprodukts (Video 2)", url: "https://www.hm-kompakt.de/video?watch=724" },
              { id: "v_725", ch: "9.4", src: "HMK", title: "Rechenregeln für das Vektorprodukt", url: "https://www.hm-kompakt.de/video?watch=725" }
            ]
          },
          {
            id: "t15_6",
            name: "Aufgabe 6 – Geraden- & Ebenendarstellungen (Parameter-, Normalen- & Koordinatenform)",
            url: BASE + "Zwisch/GeometKap8910/Aufgab6",
            courses: [
              { label: "Kap. 10.1", url: BASE + "10GeradeEbenen/ParameVonGeradeEbenen" },
              { label: "Kap. 10.2", url: BASE + "10GeradeEbenen/NormalVonGeradeEbenen" }
            ],
            videos: [
              { id: "v_726", ch: "10.1", src: "HMK", title: "Parameterform von Geraden", url: "https://www.hm-kompakt.de/video?watch=726" },
              { id: "v_731", ch: "10.1", src: "HMK", title: "Parameterform der Ebene aus drei Punkten", url: "https://www.hm-kompakt.de/video?watch=731" },
              { id: "v_730", ch: "10.1", src: "HMK", title: "Richtungsvektoren und Parameterform einer Ebene", url: "https://www.hm-kompakt.de/video?watch=730" },
              { id: "v_67998", ch: "10.2", src: "TIB", title: "Normalenform einer Geraden im ℝ²", url: "https://av.tib.eu/player/67998" },
              { id: "v_67876", ch: "10.2", src: "TIB", title: "Normalen-/Koordinatenform einer Ebene im ℝ³ (TIB AV)", url: "https://av.tib.eu/player/67876" },
              { id: "v_732", ch: "10.2", src: "HMK", title: "Normalen-/Koordinatenform einer Ebene im ℝ³ (HM-Kompakt)", url: "https://www.hm-kompakt.de/video?watch=732" }
            ]
          },
          {
            id: "t15_7",
            name: "Aufgabe 7 – Schnittpunkt Gerade–Ebene & Schnittgerade zweier Ebenen",
            url: BASE + "Zwisch/GeometKap8910/Aufgab7",
            courses: [{ label: "Kap. 10.3", url: BASE + "10GeradeEbenen/Lagebe" }],
            videos: [
              { id: "v_68014", ch: "10.3", src: "TIB", title: "Lagebeziehung zwischen Gerade und Ebene", url: "https://av.tib.eu/player/68014" },
              { id: "v_68141", ch: "10.3", src: "TIB", title: "Lagebeziehung zwischen zwei Ebenen", url: "https://av.tib.eu/player/68141" }
            ]
          },
          {
            id: "t15_extra", isExtra: true,
            name: "Ergänzende Geometrie-Videos (Kap. 9–10 · klausurrelevant)",
            courses: [{ label: "Kap. 10.4", url: BASE + "10GeradeEbenen/AbstaePunkte" }],
            videos: [
              { id: "v_715", ch: "9.2", src: "HMK", title: "Cauchy-Schwarz-Ungleichung", url: "https://www.hm-kompakt.de/video?watch=715" },
              { id: "v_716", ch: "9.2", src: "HMK", title: "Abstand zweier Punkte als Länge des Verbindungsvektors", url: "https://www.hm-kompakt.de/video?watch=716" },
              { id: "v_717", ch: "9.3", src: "HMK", title: "Winkelformel zwischen zwei Vektoren (cos φ)", url: "https://www.hm-kompakt.de/video?watch=717" },
              { id: "v_68031", ch: "10.4", src: "TIB", title: "Abstandsformel / Abstand Punkt–Ebene", url: "https://av.tib.eu/player/68031" }
            ]
          }
        ]
      },
      {
        id: "zp16", short: "ZP 1.6", topic: "Matrizen & LGS", chapters: "Kap. 11–12",
        title: "Zwischenprüfung 1.6: Matrizen und LGS (Kapitel 11 + 12)",
        tasks: [
          {
            id: "t16_1",
            name: "Aufgabe 1 – Matrixprodukt, Dimensionen bei A·x = b & Matrix-Vektor-Produkt",
            url: BASE + "Zwisch/MatrizLGSKap1112/Proble1",
            courses: [
              { label: "Kap. 11.1", url: BASE + "11Matriz/DefiniEinerMatrix" },
              { label: "Kap. 11.3", url: BASE + "11Matriz/Matrix" },
              { label: "Kap. 11.4", url: BASE + "11Matriz/Matrix/1" }
            ],
            videos: [
              { id: "v_67949", ch: "11.1", src: "TIB", title: "Definition einer (m×n)-Matrix (TIB AV)", url: "https://av.tib.eu/media/67949" },
              { id: "v_800", ch: "11.1", src: "HMK", title: "Definition einer (m×n)-Matrix (HM-Kompakt)", url: "https://www.hm-kompakt.de/video?watch=800" },
              { id: "v_68017", ch: "11.3", src: "TIB", title: "Matrix-Vektor-Multiplikation A·x (TIB AV)", url: "https://av.tib.eu/player/68017" },
              { id: "v_801", ch: "11.3", src: "HMK", title: "Matrix-Vektor-Multiplikation A·x (HM-Kompakt)", url: "https://www.hm-kompakt.de/video?watch=801" },
              { id: "v_67847", ch: "11.3", src: "TIB", title: "Rechenregeln Matrix-Vektor-Multiplikation (TIB AV)", url: "https://av.tib.eu/player/67847" },
              { id: "v_804", ch: "11.3", src: "HMK", title: "Rechenregeln Matrix-Vektor-Multiplikation (HM-Kompakt)", url: "https://www.hm-kompakt.de/video?watch=804" },
              { id: "v_819", ch: "11.4", src: "HMK", title: "Definition der Matrixmultiplikation AB", url: "https://www.hm-kompakt.de/video?watch=819" },
              { id: "v_820", ch: "11.4", src: "HMK", title: "Falksches Schema zur Matrixmultiplikation", url: "https://www.hm-kompakt.de/video?watch=820" },
              { id: "v_823", ch: "11.4", src: "HMK", title: "Rechenregeln für die Matrixmultiplikation", url: "https://www.hm-kompakt.de/video?watch=823" }
            ]
          },
          {
            id: "t16_2",
            name: "Aufgabe 2 – Transponierte einer Matrix bestimmen",
            url: BASE + "Zwisch/MatrizLGSKap1112/Aufgab2",
            courses: [{ label: "Kap. 11.5", url: BASE + "11Matriz/TranspMatrix" }],
            videos: [
              { id: "v_824", ch: "11.5", src: "HMK", title: "Transponierte Matrix Aᵀ", url: "https://www.hm-kompakt.de/video?watch=824" }
            ]
          },
          {
            id: "t16_3",
            name: "Aufgabe 3 – Unbekannte Matrix X aus Matrixgleichung A·X = B bestimmen",
            url: BASE + "Zwisch/MatrizLGSKap1112/Aufgab3",
            courses: [{ label: "Kap. 11.2", url: BASE + "11Matriz/AdditiSkalar" }],
            videos: [
              { id: "v_818", ch: "11.2", src: "HMK", title: "Addition und Skalarmultiplikation von Matrizen", url: "https://www.hm-kompakt.de/video?watch=818" }
            ],
            note: "Zusätzlich Matrixmultiplikation (Aufgabe 1) & Gauß-Verfahren (Aufgabe 4)."
          },
          {
            id: "t16_4",
            name: "Aufgabe 4 – Lineare Gleichungssysteme lösen (eindeutig & mit Parameter t)",
            url: BASE + "Zwisch/MatrizLGSKap1112/Proble4",
            courses: [
              { label: "Kap. 12.1", url: BASE + "12LinearGleich/StruktDerLoesun" },
              { label: "Kap. 12.2", url: BASE + "12LinearGleich/GaussV" }
            ],
            videos: [
              { id: "v_68097", ch: "12.1", src: "TIB", title: "Einstiegsbeispiele zu LGS im Alltag", url: "https://av.tib.eu/player/68097" },
              { id: "v_68023_12", ch: "12.1", src: "TIB", title: "LGS in Matrixschreibweise darstellen und lösen", url: "https://av.tib.eu/player/68023" },
              { id: "v_67937", ch: "12.1", src: "TIB", title: "Lösungsmenge homogener LGS (mehr Variablen als Gleichungen)", url: "https://av.tib.eu/player/67937" },
              { id: "v_67957", ch: "12.1", src: "TIB", title: "Struktur der Lösungsmenge inhomogener LGS (v + L_hom)", url: "https://av.tib.eu/player/67957" },
              { id: "v_68073", ch: "12.2", src: "TIB", title: "Gauß-Verfahren (Video 1)", url: "https://av.tib.eu/player/68073" },
              { id: "v_67916", ch: "12.2", src: "TIB", title: "Gauß-Verfahren (Video 2)", url: "https://av.tib.eu/player/67916" }
            ]
          },
          {
            id: "t16_5",
            name: "Aufgabe 5 – Korrekte Lösungsmenge eines linearen 3×3-LGS auswählen",
            url: BASE + "Zwisch/MatrizLGSKap1112/Aufgab5",
            courses: [{ label: "Kap. 12.1", url: BASE + "12LinearGleich/StruktDerLoesun" }],
            note: "Nutzt direkt die Videos aus Aufgabe 4 (homogenes/inhomogenes LGS & Gauß-Verfahren)."
          },
          {
            id: "t16_6",
            name: "Aufgabe 6 – Rang einer Matrix A bestimmen & LGS A·x = b lösen",
            url: BASE + "Zwisch/MatrizLGSKap1112/Proble6",
            courses: [{ label: "Kap. 12.3", url: BASE + "12LinearGleich/RangEinerMatrix" }],
            videos: [
              { id: "v_816", ch: "12.3", src: "HMK", title: "Rang einer Matrix (Video 1)", url: "https://www.hm-kompakt.de/video?watch=816" },
              { id: "v_817", ch: "12.3", src: "HMK", title: "Rang einer Matrix (Video 2)", url: "https://www.hm-kompakt.de/video?watch=817" }
            ],
            note: "Zusätzlich Gauß-Verfahren (Videos aus Aufgabe 4)."
          }
        ]
      }
    ]
  };
})();
