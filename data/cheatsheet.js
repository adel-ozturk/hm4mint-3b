window.HM4MINT = window.HM4MINT || {};

window.HM4MINT.cheatsheet = [
  {
    id: "cs_1", num: 1, part: "part1", partLabel: "Teil 1",
    title: "Potenzen, Logarithmen, Summen & Binomialsatz",
    html: `
      <p><strong>Potenzen &amp; Wurzeln:</strong> <code>a<sup>m</sup>·a<sup>n</sup> = a<sup>m+n</sup></code>, <code>(a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup></code>, <code>a<sup>−n</sup> = 1/a<sup>n</sup></code>, <code>ⁿ√(a<sup>m</sup>) = a<sup>m/n</sup></code></p>
      <p><strong>Logarithmen (a,b &gt; 0):</strong> <code>ln(ab) = ln a + ln b</code>, <code>ln(a/b) = ln a − ln b</code>, <code>ln(a<sup>r</sup>) = r·ln a</code>, <code>log<sub>b</sub> a = ln a / ln b</code>, <code>a<sup>x</sup> = e<sup>x ln a</sup></code>, <code>ln 1 = 0</code>, <code>ln e = 1</code>.</p>
      <p><strong>Binomialkoeffizient:</strong> <code>C(n,k) = n! / (k!(n−k)!)</code>, <code>C(n,0)=C(n,n)=1</code>, <code>C(n,k)=C(n,n−k)</code>, <code>C(n,k)+C(n,k+1)=C(n+1,k+1)</code>, <code>(a+b)<sup>n</sup> = ∑ C(n,k) a<sup>n−k</sup>b<sup>k</sup></code>, <code>∑ C(n,k) = 2<sup>n</sup></code>.</p>
      <ul>
        <li><code>∑<sub>k=1..n</sub> k = n(n+1)/2</code> · <code>∑<sub>k=1..n</sub> (2k−1) = n²</code></li>
        <li><code>∑<sub>k=1..n</sub> k² = n(n+1)(2n+1)/6</code> · <code>∑<sub>k=1..n</sub> k³ = (n(n+1)/2)²</code></li>
        <li><strong>Geometrische Summe (q ≠ 1):</strong> <code>∑<sub>k=0..n</sub> q<sup>k</sup> = (1 − q<sup>n+1</sup>)/(1 − q)</code></li>
      </ul>
    `
  },
  {
    id: "cs_2", num: 2, part: "part1", partLabel: "Teil 1",
    title: "Trigonometrie – Exakte Werte (ohne Taschenrechner!)",
    html: `
      <table class="cs-table">
        <thead><tr><th>φ</th><th>0 (0°)</th><th>π/6 (30°)</th><th>π/4 (45°)</th><th>π/3 (60°)</th><th>π/2 (90°)</th><th>π (180°)</th></tr></thead>
        <tbody>
          <tr><td><strong>sin φ</strong></td><td>0</td><td>1/2</td><td>√2/2</td><td>√3/2</td><td>1</td><td>0</td></tr>
          <tr><td><strong>cos φ</strong></td><td>1</td><td>√3/2</td><td>√2/2</td><td>1/2</td><td>0</td><td>−1</td></tr>
          <tr><td><strong>tan φ</strong></td><td>0</td><td>1/√3</td><td>1</td><td>√3</td><td>—</td><td>0</td></tr>
        </tbody>
      </table>
      <p><strong>Symmetrie:</strong> <code>sin(−x)=−sin x</code>, <code>cos(−x)=cos x</code>, <code>sin(π−x)=sin x</code>, <code>cos(π−x)=−cos x</code>, <code>sin(x+π/2)=cos x</code>, <code>cos(x+π/2)=−sin x</code>.</p>
      <p><strong>Identitäten:</strong> <code>sin²x + cos²x = 1</code>, <code>sin(x±y) = sin x cos y ± cos x sin y</code>, <code>cos(x±y) = cos x cos y ∓ sin x sin y</code>, <code>sin(2x) = 2 sin x cos x</code>, <code>cos(2x) = cos²x − sin²x</code>, <code>rad = (π/180°)·α</code>.</p>
    `
  },
  {
    id: "cs_3", num: 3, part: "part1", partLabel: "Teil 1",
    title: "Ableiten, Integrieren & Rationale Funktionen",
    html: `
      <table class="cs-table">
        <thead><tr><th>f(x)</th><th>f'(x)</th><th>F(x)</th><th>f(x)</th><th>f'(x)</th><th>F(x)</th></tr></thead>
        <tbody>
          <tr><td><code>x<sup>r</sup></code></td><td><code>r·x<sup>r−1</sup></code></td><td><code>x<sup>r+1</sup>/(r+1)</code></td><td><code>sin x</code></td><td><code>cos x</code></td><td><code>−cos x</code></td></tr>
          <tr><td><code>1/x</code></td><td><code>−1/x²</code></td><td><code>ln|x|</code></td><td><code>cos x</code></td><td><code>−sin x</code></td><td><code>sin x</code></td></tr>
          <tr><td><code>e<sup>x</sup></code></td><td><code>e<sup>x</sup></code></td><td><code>e<sup>x</sup></code></td><td><code>tan x</code></td><td><code>1/cos²x</code></td><td><code>−ln|cos x|</code></td></tr>
          <tr><td><code>a<sup>x</sup></code></td><td><code>a<sup>x</sup> ln a</code></td><td><code>a<sup>x</sup>/ln a</code></td><td><code>ln x</code></td><td><code>1/x</code></td><td><code>x ln x − x</code></td></tr>
        </tbody>
      </table>
      <p><strong>Lineare Substitution:</strong> <code>∫ f(ax+b) dx = (1/a)·F(ax+b)</code> (z. B. <code>∫ cos(πx) dx = (1/π) sin(πx)</code>).</p>
      <ul>
        <li><strong>Nullstellen (gekürzt):</strong> <code>p(x₀)=0, q(x₀)≠0</code>. Gerade Vielfachheit ⇒ kein VZW; ungerade ⇒ VZW.</li>
        <li><strong>Pole:</strong> <code>q(x<sub>p</sub>)=0, p(x<sub>p</sub>)≠0</code>. Gerade Vielfachheit ⇒ kein VZW; ungerade ⇒ VZW.</li>
        <li><strong>Asymptote (x → ±∞):</strong> <code>deg p &lt; deg q ⇒ y=0</code>; <code>deg p = deg q ⇒ y = a<sub>n</sub>/b<sub>n</sub></code>; <code>deg p = deg q + 1 ⇒</code> Polynomdivision.</li>
      </ul>
    `
  },
  {
    id: "cs_4", num: 4, part: "part1", partLabel: "Teil 1",
    title: "Analytische Geometrie (ℝ² & ℝ³)",
    html: `
      <p><strong>Skalarprodukt &amp; Winkel:</strong> <code>u·v = ∑ u<sub>i</sub>v<sub>i</sub></code>, <code>‖u‖ = √(u·u)</code>, <code>cos α = (u·v)/(‖u‖‖v‖)</code>, orthogonal ⇔ <code>u·v = 0</code>.</p>
      <p><strong>Kreuzprodukt (ℝ³):</strong> <code>u × v = (u₂v₃−u₃v₂, u₃v₁−u₁v₃, u₁v₂−u₂v₁)ᵀ</code> (⊥ u, v).</p>
      <p><strong>Fläche Parallelogramm:</strong> im ℝ³: <code>A = ‖u × v‖</code>; im ℝ²: <code>A = |u₁v₂ − u₂v₁|</code> (Dreieck = <code>½ A</code>).</p>
      <p><strong>Gerade / Ebene:</strong> Parameterform <code>x = p + tv</code> (Ebene <code>+ sw</code>). Normalenform: <code>n·(x−p) = 0</code>. Im ℝ²: zu <code>v=(a,b)ᵀ</code> ist <code>n=(−b,a)ᵀ</code>.</p>
      <p><strong>Abstand Punkt Q zu Ebene/Gerade:</strong> <code>d = |n·(q−p)| / ‖n‖</code>.</p>
      <p><strong>Lotfußpunkt F von Q auf Gerade g:</strong> <code>t* = ((q−p)·v) / ‖v‖²</code>, <code>F = p + t* v</code>.</p>
    `
  },
  {
    id: "cs_5", num: 5, part: "part2", partLabel: "Teil 2",
    title: "Beweise, Vollständige Induktion & Supremum",
    html: `
      <p><strong>Schema Vollständige Induktion für A(n), n ≥ n₀:</strong></p>
      <ol>
        <li><strong>IA:</strong> Zeige <code>A(n₀)</code> direkt (linke Seite = rechte Seite).</li>
        <li><strong>IV:</strong> Es sei <code>n ≥ n₀</code> fest, sodass <code>A(n)</code> gilt.</li>
        <li><strong>IS (n → n+1):</strong> Zeige <code>A(n+1)</code> und markiere klar, wo <strong>IV</strong> eingesetzt wird!</li>
      </ol>
      <p><strong>Betrag &amp; Dreiecksungleichung:</strong> <code>|x+y| ≤ |x| + |y|</code>, <code>||x|−|y|| ≤ |x−y|</code>.</p>
      <p><strong>Supremum/Infimum:</strong> <code>sup M</code> = kleinste obere Schranke (existiert für ∅ ≠ M ⊂ ℝ nach oben beschränkt); <code>max M = sup M</code> falls <code>sup M ∈ M</code>.</p>
    `
  },
  {
    id: "cs_6", num: 6, part: "part2", partLabel: "Teil 2",
    title: "Komplexe Zahlen ℂ & Polynome",
    html: `
      <p><strong>Kartesisch:</strong> <code>z = a + ib</code> (<code>i²=−1</code>), <code>z̄ = a − ib</code>, <code>|z| = √(a²+b²)</code>, <code>z·z̄ = |z|²</code>.</p>
      <p><strong>Inverses / Quotient:</strong> <code>z⁻¹ = z̄ / |z|² = (a−ib)/(a²+b²)</code>, <code>z₁/z₂ = (z₁ z̄₂)/|z₂|²</code>.</p>
      <p><strong>Polardarstellung <code>z = r·e<sup>iφ</sup></code> (φ ∈ (−π, π]):</strong></p>
      <ul>
        <li><code>a &gt; 0</code>: <code>φ = arctan(b/a)</code> · <code>a=0, b&gt;0</code>: <code>π/2</code> · <code>a=0, b&lt;0</code>: <code>−π/2</code></li>
        <li><code>a &lt; 0, b ≥ 0</code>: <code>arctan(b/a) + π</code> · <code>a &lt; 0, b &lt; 0</code>: <code>arctan(b/a) − π</code></li>
      </ul>
      <p><strong>de Moivre &amp; n-te Wurzeln:</strong> <code>z<sup>n</sup> = r<sup>n</sup> e<sup>inφ</sup></code>; <code>z<sub>k</sub> = ⁿ√r · e<sup>i(φ+2πk)/n</sup></code> für <code>k = 0, …, n−1</code>.</p>
      <p><strong>Quadratische Gleichung:</strong> <code>z²+pz+q=0 ⇒ (z+p/2)² = p²/4 − q = w</code> ⇒ 2 Wurzeln von <code>w</code> ziehen!</p>
    `
  },
  {
    id: "cs_7", num: 7, part: "part2", partLabel: "Teil 2",
    title: "Reelle & Komplexe Folgen",
    html: `
      <p><strong>Konvergenz:</strong> <code>lim a<sub>n</sub> = a ⇔ ∀ε&gt;0 ∃N ∀n≥N: |a<sub>n</sub>−a| &lt; ε</code>.</p>
      <p><strong>Monotoniekriterium:</strong> Monoton wachsend + nach oben beschränkt (bzw. fallend + nach unten beschränkt) ⇒ <strong>konvergent</strong>!</p>
      <p><strong>Rekursion <code>a<sub>n+1</sub> = f(a<sub>n</sub>)</code>:</strong> (1) Beschränktheit + Monotonie (Induktion) ⇒ konvergent gegen <code>a</code>; (2) Fixpunktgleichung <code>a = f(a)</code> lösen; (3) Lösung außerhalb der Schranken ausschließen.</p>
      <p><strong>Standard-Grenzwerte:</strong> <code>1/n<sup>α</sup> → 0</code> (α&gt;0), <code>q<sup>n</sup> → 0</code> (|q|&lt;1), <code>ⁿ√c → 1</code> (c&gt;0), <code>ⁿ√n → 1</code>, <code>(1+x/n)<sup>n</sup> → e<sup>x</sup></code>, <code>n<sup>k</sup>/q<sup>n</sup> → 0</code> (|q|&gt;1).</p>
      <p><strong>Komplexe Folgen:</strong> <code>z<sub>n</sub> = x<sub>n</sub> + iy<sub>n</sub> → x + iy ⇔ x<sub>n</sub> → x</code> und <code>y<sub>n</sub> → y</code>.</p>
    `
  },
  {
    id: "cs_8", num: 8, part: "part2", partLabel: "Teil 2",
    title: "Abbildungen & Stetigkeit",
    html: `
      <ul>
        <li><strong>Injektiv:</strong> <code>f(x₁) = f(x₂) ⇒ x₁ = x₂</code> (höchstens 1 Urbild)</li>
        <li><strong>Surjektiv:</strong> <code>∀y ∈ Y ∃x ∈ X: f(x) = y</code> (mindestens 1 Urbild)</li>
        <li><strong>Bijektiv:</strong> injektiv + surjektiv ⇔ Umkehrfunktion <code>f⁻¹</code> existiert.</li>
      </ul>
      <p><strong>Stetigkeit in x₀:</strong> <code>lim<sub>x→x₀⁻</sub> f(x) = lim<sub>x→x₀⁺</sub> f(x) = f(x₀)</code> (Folgenkriterium: <code>x<sub>n</sub> → x₀ ⇒ f(x<sub>n</sub>) → f(x₀)</code>).</p>
      <p><strong>Zwischenwertsatz (ZWS):</strong> <code>f</code> stetig auf <code>[a,b]</code> und <code>f(a)·f(b) &lt; 0 ⇒ ∃x₀ ∈ (a,b): f(x₀)=0</code>. <strong>Weierstraß:</strong> nimmt auf <code>[a,b]</code> Min &amp; Max an.</p>
    `
  },
  {
    id: "cs_9", num: 9, part: "part2", partLabel: "Teil 2",
    title: "Reihen & Konvergenzkriterien (Voraussetzungen prüfen!)",
    html: `
      <p><strong>Notwendiges Kriterium:</strong> <code>∑ a<sub>n</sub></code> konv. ⇒ <code>lim a<sub>n</sub> = 0</code>. Ist <code>lim a<sub>n</sub> ≠ 0</code> ⇒ sofort <strong>divergent</strong>!</p>
      <p><strong>Vergleichsreihen:</strong> Geometrisch <code>∑<sub>n≥0</sub> q<sup>n</sup> = 1/(1−q)</code> (|q|&lt;1); harmonisch <code>∑ 1/n<sup>α</sup></code> konv. ⇔ <code>α &gt; 1</code> (<code>∑ 1/n</code> div.!); Exponentialreihe <code>∑ z<sup>n</sup>/n! = e<sup>z</sup></code>.</p>
      <ul>
        <li><strong>Leibniz (<code>∑(−1)<sup>n</sup> b<sub>n</sub></code>):</strong> (1) <code>b<sub>n</sub> ≥ 0</code>, (2) <code>(b<sub>n</sub>)</code> <strong>monoton fallend</strong>, (3) <code>lim b<sub>n</sub> = 0</code> ⇒ konv.!</li>
        <li><strong>Quotientenkriterium:</strong> <code>L = lim |a<sub>n+1</sub>/a<sub>n</sub>|</code>: <code>L&lt;1</code> abs. konv.; <code>L&gt;1</code> div.; <code>L=1</code> k. A.</li>
        <li><strong>Wurzelkriterium:</strong> <code>L = lim ⁿ√|a<sub>n</sub>|</code>: <code>L&lt;1</code> abs. konv.; <code>L&gt;1</code> div.; <code>L=1</code> k. A.</li>
        <li><strong>Majorante / Minorante:</strong> <code>|a<sub>n</sub>| ≤ b<sub>n</sub></code> &amp; <code>∑ b<sub>n</sub></code> konv. ⇒ abs. konv.</li>
      </ul>
    `
  },
  {
    id: "cs_10", num: 10, part: "part2", partLabel: "Teil 2",
    title: "Komplexe Potenzreihen ∑ aₙ(z − z₀)ⁿ",
    html: `
      <p><strong>Konvergenzradius R (Cauchy-Hadamard):</strong> <code>R = 1 / lim sup ⁿ√|a<sub>n</sub>|</code> oder (falls existent) <code>R = lim |a<sub>n</sub> / a<sub>n+1</sub>|</code>.</p>
      <p><strong>Achtung bei Lücken</strong> (z. B. <code>(z−z₀)<sup>2n</sup></code>): Direkt Wurzel- oder Quotientenkriterium auf <code>|a<sub>n</sub>(z−z₀)<sup>2n</sup>| &lt; 1</code> anwenden und nach <code>|z−z₀|</code> auflösen!</p>
      <ul>
        <li><code>|z − z₀| &lt; R</code>: <strong>absolut konvergent</strong> (offene Kreisscheibe <code>D</code>).</li>
        <li><code>|z − z₀| &gt; R</code>: <strong>divergent</strong>.</li>
        <li><strong>Rand <code>|z − z₀| = R</code>:</strong> Einzeln testen (<code>z = z₀ + R·e<sup>iφ</sup></code> einsetzen ⇒ Notw. Krit., Leibniz oder Majorante prüfen).</li>
      </ul>
    `
  },
  {
    id: "cs_11", num: 11, part: "part3b", partLabel: "Teil 3b",
    title: "[3b] Matrizen, LGS, Gauß, Rang & Basis",
    html: `
      <p><strong>Rechenregeln:</strong> <code>(AB)<sup>T</sup> = B<sup>T</sup>A<sup>T</sup></code>, <code>(AB)<sup>−1</sup> = B<sup>−1</sup>A<sup>−1</sup></code>, <code>(A<sup>−1</sup>)<sup>T</sup> = (A<sup>T</sup>)<sup>−1</sup></code>. Symmetrisch ⇔ <code>A<sup>T</sup> = A</code>.</p>
      <p><strong>LGS Ax = b (A ∈ 𝕂<sup>m×n</sup>):</strong> <code>(A | b)</code> per Gauß auf ZSF (<code>rg(A)</code> = Nichtnullzeilen):</p>
      <ul>
        <li>Lösbar ⇔ <code>rg(A) = rg(A | b)</code> (keine Widerspruchszeile).</li>
        <li>Eindeutig lösbar ⇔ <code>rg(A) = rg(A | b) = n</code>.</li>
        <li>Freie Parameter: <code>dim(ker A) = n − rg(A)</code>.</li>
      </ul>
      <p><strong>Shortcut für n Vektoren im 𝕂<sup>n</sup>:</strong> <code>Basis ⇔ lin. unabh. ⇔ EZS ⇔ rg(A) = n ⇔ det(A) ≠ 0</code>.</p>
    `
  },
  {
    id: "cs_12", num: 12, part: "part3b", partLabel: "Teil 3b",
    title: "[3b] Inverse, Determinanten & Cramersche Regel",
    html: `
      <p><strong>Inverse A⁻¹ (existiert ⇔ det A ≠ 0):</strong> 2×2: <code>[a,b; c,d]<sup>−1</sup> = 1/(ad−bc)·[d,−b; −c,a]</code>. Für n×n: Gauß-Jordan <code>(A | I<sub>n</sub>) ⇝ (I<sub>n</sub> | A<sup>−1</sup>)</code>.</p>
      <ul>
        <li><strong>det:</strong> 2×2 <code>ad−bc</code>; 3×3 <strong>Sarrus</strong> oder <strong>Laplace-Entwicklung</strong> <code>det A = ∑ (−1)<sup>i+j</sup> a<sub>ij</sub> det A<sub>ij</sub></code> (Zeile/Spalte mit vielen Nullen).</li>
        <li><strong>Regeln:</strong> <code>det(AB) = det A · det B</code>, <code>det(A<sup>T</sup>) = det A</code>, <code>det(λA) = λ<sup>n</sup> det A</code>, <code>det(A<sup>−1</sup>) = 1/det A</code>.</li>
        <li><strong>Zeilenumformungen:</strong> Tausch ⇒ <code>·(−1)</code>; Zeile <code>·λ ⇒ ·λ</code>; Zeile <code>+ λ·Zeile ⇒</code> unverändert!</li>
      </ul>
      <p><strong>Cramersche Regel (det A ≠ 0):</strong> <code>x<sub>i</sub> = det(A<sub>i</sub>) / det(A)</code> (<code>i</code>-te Spalte durch <code>b</code> ersetzen).</p>
    `
  },
  {
    id: "cs_13", num: 13, part: "part3b", partLabel: "Teil 3b",
    title: "[3b] Vektorräume & Lineare Abbildungen",
    html: `
      <p><strong>Untervektorraum-Test (U ⊆ V):</strong> (1) <code>0 ∈ U</code>, (2) <code>u+v ∈ U</code>, (3) <code>λu ∈ U</code>.</p>
      <p><strong>Lineare Abbildung φ<sub>B</sub>: 𝕂<sup>n</sup> → 𝕂<sup>m</sup>, x ↦ Bx:</strong></p>
      <ul>
        <li><strong>Kern:</strong> <code>ker(φ<sub>B</sub>) = {x : Bx=0}</code>, <code>dim(ker) = n − rg(B)</code>.</li>
        <li><strong>Bild:</strong> <code>im(φ<sub>B</sub>) = span(Spalten von B)</code>, <code>dim(im) = rg(B)</code>.</li>
        <li><strong>Rangsatz:</strong> <code>dim(ker φ<sub>B</sub>) + dim(im φ<sub>B</sub>) = n</code>.</li>
        <li><strong>Injektiv</strong> ⇔ <code>rg(B) = n</code> (nur für <code>n ≤ m</code>!) · <strong>Surjektiv</strong> ⇔ <code>rg(B) = m</code> (nur für <code>m ≤ n</code>!).</li>
      </ul>
      <p><em>Shortcut:</em> Bei <code>ℝ⁴ → ℝ⁵</code> ist <code>rg(B) ≤ 4 &lt; 5</code> ⇒ niemals surjektiv!</p>
    `
  },
  {
    id: "cs_14", num: 14, part: "part3b", partLabel: "Teil 3b",
    title: "[3b] Orthonormalbasis (ONB) & Gram-Schmidt",
    html: `
      <p><strong>ONB {u₁, …, u<sub>k</sub>}:</strong> <code>u<sub>i</sub>·u<sub>j</sub> = 1</code> für <code>i=j</code>, sonst <code>0</code>.</p>
      <p><strong>Gram-Schmidt aus l. u. Vektoren v₁, v₂, v₃:</strong></p>
      <ul>
        <li><code>u₁ = v₁ / ‖v₁‖</code></li>
        <li><code>w₂ = v₂ − (v₂·u₁)u₁</code>, <code>u₂ = w₂ / ‖w₂‖</code></li>
        <li><code>w₃ = v₃ − (v₃·u₁)u₁ − (v₃·u₂)u₂</code>, <code>u₃ = w₃ / ‖w₃‖</code></li>
      </ul>
      <p><strong>Zeitsparer:</strong> Pythagoras für ONB: <code>‖c₁u₁ + … + c<sub>k</sub>u<sub>k</sub>‖ = √(c₁² + … + c<sub>k</sub>²)</code> (z. B. <code>‖3u₁ − 4u₂‖ = 5</code>). Ergänzung im ℝ³: <code>u₃ = u₁ × u₂</code>!</p>
    `
  },
  {
    id: "cs_15", num: 15, part: "part3b", partLabel: "Teil 3b",
    title: "[3b] Eigenwerte, Eigenvektoren & Symmetrische Matrizen",
    html: `
      <p><strong>Definition:</strong> <code>Av = λv</code> mit <code>v ≠ 0</code>.</p>
      <ol>
        <li><strong>Charakteristisches Polynom:</strong> <code>p<sub>A</sub>(λ) = det(A − λI) = 0</code> lösen (nicht sofort alles ausmultiplizieren – erst entwickeln/faktorisieren!).</li>
        <li><strong>Sofort-Kontrolle:</strong> <code>∑ λ<sub>i</sub> = Spur(A) = ∑ a<sub>ii</sub></code> und <code>∏ λ<sub>i</sub> = det(A)</code>.</li>
        <li><strong>Eigenvektoren:</strong> Homogenes LGS <code>(A − λ<sub>i</sub>I)v = 0</code> lösen (muss mindestens 1 Nullzeile ergeben!).</li>
      </ol>
      <p><strong>Symmetrische reelle Matrizen (A<sup>T</sup> = A):</strong> Alle Eigenwerte sind <strong>reell</strong>; EV zu verschiedenen EW sind automatisch <strong>orthogonal</strong>; immer orthogonal diagonalisierbar (<code>Q<sup>T</sup>AQ = D</code>).</p>
    `
  },
  {
    id: "cs_16", num: 16, part: "exam", partLabel: "Klausur",
    title: "HM4mint Punkte-Check & Klausurregeln",
    html: `
      <ul>
        <li>Immer <strong>alle Satzvoraussetzungen</strong> explizit prüfen (Monotonie bei Leibniz, Stetigkeit beim ZWS, <code>v ≠ 0</code> bei Eigenvektoren)!</li>
        <li>Ergebnisse vereinfachen &amp; Brüche vollständig kürzen; pro Aufgabe <strong>nur eine Lösung</strong> stehen lassen.</li>
        <li><strong>Bestehensgrenze:</strong> 50 % der Punkte (120 Min. + 10 Min. Einarbeitung).</li>
        <li><strong>Checkliste Klausurtag:</strong> Perso/Pass, blaue/schwarze <em>nicht radierbare</em> Stifte, genau <strong>1 handbeschriebenes DIN-A4-Blatt</strong> (keine Ausdrucke/Tablet-Zettel!), Vertiefung (<strong>3b: Lineare Algebra</strong>) + Hörsaalnummer.</li>
      </ul>
    `
  }
];
