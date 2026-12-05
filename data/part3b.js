window.HM4MINT = window.HM4MINT || {};
window.HM4MINT.parts = window.HM4MINT.parts || {};

(function () {
  const BASE = "https://hm4mint.nrw/hm1/link/HoeherMathem1/Teil3bLinearGleichEigenw/";

  window.HM4MINT.parts.part3b = {
    id: "part3b",
    short: "Teil 3b",
    title: "Teil 3b: Lineare Algebra",
    subtitle: "Kapitel 1–5 · Zwischenprüfungen 3b.1–3b.2",
    thresholdPct: 80,
    overviewUrl: BASE + "Zwisch/Gen",
    zps: [
      {
        id: "zp3b1", short: "ZP 3b.1", topic: "Matrizen & Determinanten", chapters: "Kap. 1–3",
        title: "Zwischenprüfung 3b.1: Matrizen (Kapitel 1 + 2 + 3)",
        tasks: [
          {
            id: "t3b1_1",
            name: "Aufgabe 1 – Lineare Gleichungssysteme lösen (eindeutig bzw. mit Parameter t)",
            url: BASE + "Zwisch/MatrizKap123/Aufgab1",
            courses: [
              { label: "Kap. 2.1", url: BASE + "2LinearGleich/LinearGleich" },
              { label: "Kap. 2.2", url: BASE + "2LinearGleich/GaussV" }
            ],
            videos: [
              { id: "v3b_68023", ch: "2.1", src: "TIB", title: "LGS in Matrixschreibweise darstellen und lösen", url: "https://av.tib.eu/player/68023" },
              { id: "v3b_67937", ch: "2.1", src: "TIB", title: "Homogene LGS und linear unabhängige Lösungen", url: "https://av.tib.eu/player/67937" },
              { id: "v3b_67957", ch: "2.1", src: "TIB", title: "Lösungsmenge inhomogener LGS", url: "https://av.tib.eu/player/67957" },
              { id: "v3b_68073", ch: "2.2", src: "TIB", title: "Gauß-Verfahren mit erweiterter Koeffizientenmatrix (allg. Körper)", url: "https://av.tib.eu/player/68073" }
            ]
          },
          {
            id: "t3b1_2",
            name: "Aufgabe 2 – Rang(A) bestimmen & LGS A·x = b lösen",
            url: BASE + "Zwisch/MatrizKap123/Aufgab2",
            courses: [{ label: "Kap. 2.3", url: BASE + "2LinearGleich/ZeilenDurchMatrizRang" }],
            videos: [
              { id: "v3b_816", ch: "2.3", src: "HMK", title: "Rang einer Matrix / voller Rang (Video 1)", url: "https://www.hm-kompakt.de/video?watch=816" },
              { id: "v3b_817", ch: "2.3", src: "HMK", title: "Rang einer Matrix / voller Rang (Video 2)", url: "https://www.hm-kompakt.de/video?watch=817" }
            ]
          },
          {
            id: "t3b1_3",
            name: "Aufgabe 3 – Inverse Matrix einer komplexen 3×3-Matrix bestimmen",
            url: BASE + "Zwisch/MatrizKap123/Aufgab3",
            courses: [
              { label: "Kap. 3.1", url: BASE + "3QuadraMatrizDeterm/QuadraMatriz" },
              { label: "Kap. 3.2", url: BASE + "3QuadraMatrizDeterm/InvertMatrizInvers" }
            ],
            videos: [
              { id: "v3b_68080", ch: "3.1", src: "TIB", title: "Rechnen mit quadratischen Matrizen (Nullteiler / Nicht-Kommutativität)", url: "https://av.tib.eu/player/68080" },
              { id: "v3b_829", ch: "3.1", src: "HMK", title: "Definition invertierbare Matrix", url: "https://www.hm-kompakt.de/video?watch=829" },
              { id: "v3b_67872", ch: "3.1", src: "TIB", title: "Quadratische Matrizen im Kontext linearer Abbildungen", url: "https://av.tib.eu/player/67872" },
              { id: "v3b_67866", ch: "3.2", src: "TIB", title: "Berechnung der Inversen mittels Gauß-Algorithmus", url: "https://av.tib.eu/player/67866" },
              { id: "v3b_831", ch: "3.2", src: "HMK", title: "Rechenregeln für inverse Matrizen", url: "https://www.hm-kompakt.de/video?watch=831" }
            ]
          },
          {
            id: "t3b1_4",
            name: "Aufgabe 4 – Eindeutige Lösung eines 3×3-LGS mit Cramerscher Regel (det(A), det(A_i|b), x)",
            url: BASE + "Zwisch/MatrizKap123/Aufgab4",
            courses: [
              { label: "Kap. 3.3", url: BASE + "3QuadraMatrizDeterm/Determ" },
              { label: "Kap. 3.4", url: BASE + "3QuadraMatrizDeterm/CramerRegel" }
            ],
            videos: [
              { id: "v3b_67920", ch: "3.3", src: "TIB", title: "3×3-Matrizen, Regel von Sarrus & Determinantenmultiplikationssatz", url: "https://av.tib.eu/player/67920" },
              { id: "v3b_68123", ch: "3.4", src: "TIB", title: "Cramersche Regel & Inverse (Zusammenfassung)", url: "https://av.tib.eu/player/68123" }
            ]
          },
          {
            id: "t3b1_5",
            name: "Aufgabe 5 – Determinante & Inverse einer komplexen 2×2-Matrix + Parameter a für Invertierbarkeit (3×3)",
            url: BASE + "Zwisch/MatrizKap123/Proble5",
            courses: [
              { label: "Kap. 3.2", url: BASE + "3QuadraMatrizDeterm/InvertMatrizInvers" },
              { label: "Kap. 3.3", url: BASE + "3QuadraMatrizDeterm/Determ" }
            ],
            videos: [
              { id: "v3b_69358", ch: "3.2", src: "TIB", title: "Beispielaufgaben zur Invertierungsregel (2×2)", url: "https://av.tib.eu/player/69358" },
              { id: "v3b_69359", ch: "3.3", src: "TIB", title: "Definition der Determinante & Zeilenvertauschung", url: "https://av.tib.eu/player/69359" },
              { id: "v3b_69360", ch: "3.3", src: "TIB", title: "Beweis: det(A) ≠ 0 ⇔ invertierbar + Beispiel", url: "https://av.tib.eu/player/69360" }
            ]
          },
          {
            id: "t3b1_6",
            name: "Aufgabe 6 – 3×3-Matrix aus Indexvorschrift aufstellen, Transponierte Aᵀ & det(A) bestimmen",
            url: BASE + "Zwisch/MatrizKap123/Aufgab6",
            courses: [
              { label: "Kap. 1.1", url: BASE + "1Matriz/Matriz" },
              { label: "Kap. 1.3", url: BASE + "1Matriz/RechneMitTranspMatriz" }
            ],
            videos: [
              { id: "v3b_67949", ch: "1.1", src: "TIB", title: "Einführung Matrizen M(m×n; K)", url: "https://av.tib.eu/player/67949" },
              { id: "v3b_800", ch: "1.1", src: "HMK", title: "Matrizen-Notation und Grundlagen", url: "https://www.hm-kompakt.de/video?watch=800" },
              { id: "v3b_824", ch: "1.3", src: "HMK", title: "Transponierte Matrix und Rechenregeln", url: "https://www.hm-kompakt.de/video?watch=824" }
            ]
          },
          {
            id: "t3b1_7",
            name: "Aufgabe 7 – Matrixgleichung A·X = B nach Matrix X auflösen",
            url: BASE + "Zwisch/MatrizKap123/Aufgab7",
            courses: [
              { label: "Kap. 1.1", url: BASE + "1Matriz/Matriz" },
              { label: "Kap. 1.2", url: BASE + "1Matriz/Matrix" }
            ],
            videos: [
              { id: "v3b_818", ch: "1.1", src: "HMK", title: "Rechenregeln für Addition und Skalarmultiplikation", url: "https://www.hm-kompakt.de/video?watch=818" },
              { id: "v3b_68029", ch: "1.1", src: "TIB", title: "Ausblick auf Vektorräume und lineare Abbildungen", url: "https://av.tib.eu/player/68029" },
              { id: "v3b_68017", ch: "1.2", src: "TIB", title: "Matrix-Vektor-Multiplikation (TIB AV)", url: "https://av.tib.eu/player/68017" },
              { id: "v3b_801", ch: "1.2", src: "HMK", title: "Matrix-Vektor-Multiplikation (HM-Kompakt)", url: "https://www.hm-kompakt.de/video?watch=801" },
              { id: "v3b_819", ch: "1.2", src: "HMK", title: "Multiplikation zweier Matrizen", url: "https://www.hm-kompakt.de/video?watch=819" },
              { id: "v3b_67925", ch: "1.2", src: "TIB", title: "Matrix-Multiplikation über lineare Abbildungen", url: "https://av.tib.eu/player/67925" },
              { id: "v3b_820", ch: "1.2", src: "HMK", title: "Falksches Schema", url: "https://www.hm-kompakt.de/video?watch=820" },
              { id: "v3b_823", ch: "1.2", src: "HMK", title: "Rechenregeln & Verträglichkeit mit Skalaren", url: "https://www.hm-kompakt.de/video?watch=823" },
              { id: "v3b_67891", ch: "1.2", src: "TIB", title: "Rechenregeln im Zusammenhang mit linearen Abbildungen", url: "https://av.tib.eu/player/67891" }
            ]
          },
          {
            id: "t3b1_8",
            name: "Aufgabe 8 – Determinante einer 5×5-Matrix berechnen",
            url: BASE + "Zwisch/MatrizKap123/Aufgab8",
            courses: [{ label: "Kap. 3.3", url: BASE + "3QuadraMatrizDeterm/Determ" }],
            videos: [
              { id: "v3b_67915", ch: "3.3", src: "TIB", title: "Laplace-Entwicklung mit Beispiel", url: "https://av.tib.eu/player/67915" }
            ]
          }
        ]
      },
      {
        id: "zp3b2", short: "ZP 3b.2", topic: "Vektorräume & Eigenwerte", chapters: "Kap. 4–5",
        title: "Zwischenprüfung 3b.2: Vektorraum, Eigenwerte, -vektoren (Kapitel 4 + 5)",
        tasks: [
          {
            id: "t3b2_1",
            name: "Aufgabe 1 – Abbildungsmatrix B_f^S bezüglich einer Basis B und Standardbasis S bestimmen",
            url: BASE + "Zwisch/VektorEigenwVektorKap45/Aufgab1",
            courses: [
              { label: "Kap. 4.1", url: BASE + "4VektorLinearAbbild/AllgemVektor" },
              { label: "Kap. 4.2", url: BASE + "4VektorLinearAbbild/LinearAbbild" }
            ],
            videos: [
              { id: "v3b_68056", ch: "4.1", src: "TIB", title: "Grundlagen zu Vektoren und allgemeiner Vektorraumbegriff", url: "https://av.tib.eu/player/68056" },
              { id: "v3b_68037", ch: "4.1", src: "TIB", title: "Untervektorraum-Kriterium", url: "https://av.tib.eu/player/68037" },
              { id: "v3b_67873", ch: "4.1", src: "TIB", title: "Matrizenräume als Vektorräume", url: "https://av.tib.eu/player/67873" },
              { id: "v3b_68221", ch: "4.1", src: "TIB", title: "Linearer Spann / lineare Hülle", url: "https://av.tib.eu/player/68221" },
              { id: "v3b_68112", ch: "4.1", src: "TIB", title: "Erzeugendensysteme von Vektorräumen", url: "https://av.tib.eu/player/68112" },
              { id: "v3b_67842", ch: "4.1", src: "TIB", title: "Vertiefung lineare Abhängigkeit und Unabhängigkeit", url: "https://av.tib.eu/player/67842" },
              { id: "v3b_68144", ch: "4.1", src: "TIB", title: "Basis eines Vektorraums anhand von Beispielen", url: "https://av.tib.eu/player/68144" },
              { id: "v3b_67858", ch: "4.1", src: "TIB", title: "Dimension eines Vektorraums mit Beispielen", url: "https://av.tib.eu/player/67858" },
              { id: "v3b_68018", ch: "4.1", src: "TIB", title: "Basisergänzungssatz und Folgerungen", url: "https://av.tib.eu/player/68018" },
              { id: "v3b_68105", ch: "4.1", src: "TIB", title: "Koordinatendarstellung / Basis-Schreibweise", url: "https://av.tib.eu/player/68105" },
              { id: "v3b_67968", ch: "4.2", src: "TIB", title: "Jede lineare Abbildung als Matrixmultiplikation", url: "https://av.tib.eu/player/67968" },
              { id: "v3b_67848", ch: "4.2", src: "TIB", title: "Abhängigkeit der Abbildungsmatrix von gewählten Basen", url: "https://av.tib.eu/player/67848" },
              { id: "v3b_68138", ch: "4.2", src: "TIB", title: "Beispiel Ableitungsabbildung auf Polynomräumen", url: "https://av.tib.eu/player/68138" },
              { id: "v3b_67843", ch: "4.2", src: "TIB", title: "Basiswechsel und Koordinatentransformation", url: "https://av.tib.eu/player/67843" }
            ]
          },
          {
            id: "t3b2_2",
            name: "Aufgabe 2 – Gram-Schmidt-Orthonormalisierungsverfahren für einen Untervektorraum des ℝ³",
            url: BASE + "Zwisch/VektorEigenwVektorKap45/Aufgab2",
            courses: [{ label: "Kap. 4.3", url: BASE + "4VektorLinearAbbild/OrthogOrthon" }],
            videos: [
              { id: "v3b_68004", ch: "4.3", src: "TIB", title: "Zielsetzung orthogonaler Basen und Skalarprodukt", url: "https://av.tib.eu/player/68004" },
              { id: "v3b_68142", ch: "4.3", src: "TIB", title: "Beispiel eines nicht-Standard-Skalarprodukts im ℝ²", url: "https://av.tib.eu/player/68142" },
              { id: "v3b_68046", ch: "4.3", src: "TIB", title: "Orthogonal- und Orthonormalbasen in allgemeinen reellen Vektorräumen", url: "https://av.tib.eu/player/68046" }
            ]
          },
          {
            id: "t3b2_3",
            name: "Aufgabe 3 – Charakteristisches Polynom p_A(t) einer 3×3-Matrix bestimmen",
            url: BASE + "Zwisch/VektorEigenwVektorKap45/Aufgab3",
            courses: [{ label: "Kap. 5.1", url: BASE + "5EigenwEigenvCharakPolyn/EigenwEigenv" }],
            videos: [
              { id: "v3b_67961", ch: "5.1", src: "TIB", title: "Eigenwerte & Eigenvektoren: Einleitung & anschauliche Verdeutlichung", url: "https://av.tib.eu/player/67961" },
              { id: "v3b_67881", ch: "5.1", src: "TIB", title: "Systematische Berechnung von Eigenwerten & Eigenvektoren", url: "https://av.tib.eu/player/67881" }
            ]
          },
          {
            id: "t3b2_4",
            name: "Aufgabe 4 – Eigenwerte und zugehörige Eigenvektoren einer 2×2-Matrix bestimmen",
            url: BASE + "Zwisch/VektorEigenwVektorKap45/Aufgab4",
            courses: [{ label: "Kap. 5.1", url: BASE + "5EigenwEigenvCharakPolyn/EigenwEigenv" }],
            videos: [
              { id: "v3b_67922", ch: "5.1", src: "TIB", title: "Weitere Beispiele für 2×2- und 3×3-Matrizen", url: "https://av.tib.eu/player/67922" }
            ],
            note: "Zusätzlich systematische Berechnung (Videos 67961 & 67881 aus Aufgabe 3)."
          },
          {
            id: "t3b2_5",
            name: "Aufgabe 5 – Eigenwerte einer 3×3-Matrix (bei zwei geg. EV) & dritten lin. unabh. EV bestimmen",
            url: BASE + "Zwisch/VektorEigenwVektorKap45/Aufgab5",
            courses: [{ label: "Kap. 5.1", url: BASE + "5EigenwEigenvCharakPolyn/EigenwEigenv" }],
            note: "Nutzt die Videos zu Eigenwerten & Eigenvektoren aus Aufgabe 3 & 4."
          },
          {
            id: "t3b2_6",
            name: "Aufgabe 6 – Hauptachsenform einer symmetrischen 2×2-Matrix & Kegelschnitt identifizieren",
            url: BASE + "Zwisch/VektorEigenwVektorKap45/Proble6",
            courses: [{ label: "Kap. 5.2", url: BASE + "5EigenwEigenvCharakPolyn/SymmetReelleMatriz" }],
            videos: [
              { id: "v3b_68098", ch: "5.2", src: "TIB", title: "Eigenvektoren symmetrischer reeller Matrizen", url: "https://av.tib.eu/player/68098" },
              { id: "v3b_68039", ch: "5.2", src: "TIB", title: "Hauptachsentransformation / Hauptträgheitsachsen als Anwendung", url: "https://av.tib.eu/player/68039" }
            ]
          }
        ]
      }
    ]
  };
})();
