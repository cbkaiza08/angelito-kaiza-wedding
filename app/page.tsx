import MemoriesSlideshow from "./components/MemoriesSlideshow";
import WeddingCountdown from "./components/WeddingCountdown";
import GiftConfirmation from "./components/GiftConfirmation";
import WeddingNavigation from "./components/WeddingNavigation";
import WeddingMusic from "./components/WeddingMusic";
export default function Home() {
  return (
    <main className="wedding-page">

     {/* Wedding Header */}
<header className="site-header">
  <WeddingMusic />
</header>
     
<WeddingNavigation />

      {/* Wedding Cover */}
      <section id="home" className="cover">

        <div className="newspaper-label">
          <strong>BATANGAS – ESPESYAL NA ISYU</strong>
          <span>BIYERNES, ENERO 15, 2027</span>
        </div>

        <div className="cover-title">
          <h1>ANGELITO & KAIZA</h1>
          <p>Ang Pag-iisang Dibdib</p>
        </div>

        {/* Main Wedding Photo */}
<div className="hero-photo">
  <img
    src="/wedding-cover.jpg"
    alt="Angelito and Kaiza wedding photograph"
    className="cover-image"
  />
</div>

        <div className="photo-caption">
          <strong>#KaizaAngelitoPanghabambuhay</strong>
          <span>FRIDAY · JANUARY 15, 2027</span>
        </div>

        <div className="birds">♡ ❧ ♡</div>

      </section>
  <WeddingCountdown />

      {/* Isang Paanyaya */}
      <section id="invitation" className="invitation-section">

        <div className="bird-decoration">♡ ❧ ♡</div>

        <h2>Isang Paanyaya</h2>

        <div className="invitation-message">
          <p>
            Sa aming minamahal na pamilya at mga kaibigan,
            kasama ng aming mga magulang, malugod namin
            kayong inaanyayahan na saksihan at ipagdiwang
            ang pagsisimula ng aming bagong kabanata.
            Ang inyong pagmamahal at suporta ay naging
            mahalagang bahagi ng aming kuwento, at lubos
            kaming nagagalak na maging kasama namin kayo
            sa araw na ito.
          </p>

          <p>
            Halina’t samahan kami sa isang araw na puno
            ng pagmamahal, tawanan, at mga alaala na
            hindi kailanman malilimutan.
          </p>
        </div>

        <div className="invitation-signature">
          <p>Buong pagmamahal,</p>
          <h3>Angelito at Kaiza</h3>
        </div>

        <div className="bird-decoration bottom-birds">
          ♡ ❧ ♡
        </div>

      </section>

      {/* Wedding Details */}
      <section id="details" className="details-section">

        <h2>Detalye ng Pag-iisang Dibdib</h2>

        <div className="details-grid">

          {/* Church */}
          <div className="venue-card">
            <h3>Seremonya ng Kasal</h3>

            <strong>San Guillermo Parish Church</strong>

            <p>
              J. Trinidad St, Poblacion Barangay 5,
              Talisay, Batangas
            </p>

            <p>3:00 PM</p>
            <p>ENERO 15, 2027</p>

            <img
  src="/Church.jpg"
  alt="San Guillermo Parish Church"
  className="venue-image"
/>

            <a
              href="https://www.google.com/maps/search/?api=1&query=San+Guillermo+Parish+Church+Talisay+Batangas"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Maps
            </a>
          </div>

          {/* Reception */}
          <div className="venue-card">
            <h3>Salu-Salo</h3>

            <strong>Eleganzia Lakeview Resort</strong>

            <p>
              Barangay Tranca, Talisay,
              Batangas
            </p>

            <p>6:00 PM</p>
            <p>Pica-pica bago magsimula ang programa</p>

            <img
  src="/Reception.jpg"
  alt="Eleganzia Lakeview Resort"
  className="venue-image"
/>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Eleganzia+Lakeview+Resort+Talisay+Batangas"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Maps
            </a>
          </div>

        </div>

        <div className="details-footer">
          BIYERNES · ENERO 15, 2027
        </div>

      </section>

      {/* Mga Gabay */}
      <section id="entourage" className="entourage-section">

        <h2>Mga Gabay</h2>

        <h3>Mahal Naming mga Magulang</h3>

        <div className="parents-grid">
          <p>
            G. Sotero Cabillo<br />
            Gng. Delsa Cabillo
          </p>

<div className="parent-column">
  <p>G. Antonio Lu <span className="deceased">†</span></p>
  <p>Gng. Josefa Baclao <span className="deceased">†</span></p>

  <div className="parent-proxy">
    <p className="proxy-label">
      Kinakatawan ng kanilang mga anak
    </p>
    <p>Josephine Martinez at</p>
    <p>Josefa Rijessa Almodovar</p>
  </div>
</div>

        </div>

        <h3>Mga Gabay sa Aming Buhay</h3>

        <div className="sponsors-grid">
          <div>
            Ponciano Aala<br />
            Cresenciano Padilla<br />
            Michael Cabello<br />
            Roland Nasol<br />
            Raul Padilla<br />
            Antonio Garcia<br />
            Emiliano Mabuyo<br />
            Ruperto Precilla<br />
            Michael Soriano<br />
            Jayson Cruz
          </div>

          <div>
            Lucy Aala<br />
            Agnes Baroga<br />
            Liezel Landicho<br />
            Leonila Nasol<br />
            Helen Padilla<br />
            Rosalinda Garcia<br />
            Fatima Mabuyo<br />
            Milagros Precilla<br />
            Cryz Soriano<br />
            Amorfina Cabello
          </div>
        </div>

      </section>

{/* Mga Natatanging Ginoo at Binibini */}
<section id ="abay" className="special-entourage">

  <h2>Mga Natatanging Ginoo at Binibini</h2>

  <div className="special-row">
    <div>
      <h4>Piling Maginoo</h4>
      <p>Mark Joseph Lu</p>
    </div>
    <div>
      <h4>Binibining Pandangal</h4>
      <p>Chesly Banawa</p>
    </div>
  </div>

  
<div className="special-pair">
  <h4>Magbibigay Tanglaw sa Aming Bagong Landas</h4>
  <div className="special-names">
    <p>Rocky Tan</p>
    <p>Justine Banawa</p>
  </div>
</div>

<div className="special-pair">
  <h4>Magbibigay Sukob sa Aming Pagiging Isa</h4>
  <div className="special-names">
    <p>Jedison Maloles</p>
    <p>Abegail Vito</p>
  </div>
</div>

<div className="special-pair">
  <h4>Magbibigay ng Tali ng Katiwasayan</h4>
  <div className="special-names">
    <p>Arvhyn Vito</p>
    <p>Vanessa Anne Vito</p>
  </div>
</div>
</section>

{/* Groomsmen and Bridesmaids */}
<section className="wedding-party">

  <h2>Mga Ginoo at Binibining Abay ng Ikakasal</h2>

  <div className="wedding-party-grid">

    <div>
      Felix Sagun<br />
      Gian Hernandez<br />
      Geoffrey Maloles<br />
      Benjie Maloles<br />
      Ferdinand Lopez<br />
      Aries Maloles<br />
      Marvin Mabuyo<br />
      Kervie Clark Delos Santos<br />
      Michele Malabanan<br />
      Jomar Banawa<br />
      Kits Fulgencio<br />
      John Oliver Frilles
    </div>

    <div>
      Shaira Jane Baroga<br />
      Mary Fae Maloles<br />
      Kathleen Joyce Ronsairo<br />
      Maricar Cabello<br />
      Allysa Eunice Almodovar<br />
      Jehannah Cayla Martinez<br />
      Aileen Joyce Alvarez<br />
      Kimfer Llaine Garais<br />
      Kimberly Barqueros<br />
      Leigh Ann Lizardo<br />
      Anne Maloles<br />
      Noime Hernandez
    </div>

  </div>

</section>

{/* Mga Tagapag-ingat ng Sagisag */}
<section className="symbol-bearers">

  <h2>Mga Tagapag-ingat ng Sagisag</h2>

  <div className="symbol-role">
    <h4>Tagapag-ingat ng Sagisag ng Aming Pangmamahalan</h4>
    <p>Johannzen Clyde Martinez</p>
  </div>

  <div className="symbol-role">
    <h4>Tagapag-ingat ng Sagisag ng Aming Kasaganahan</h4>
    <p>Joaquin Andrei Cabillo</p>
  </div>

  <div className="symbol-role">
    <h4>Tagapag-ingat ng Sagisag ng Aming Pananampalataya</h4>
    <p>Ethan Miguel Lu</p>
  </div>

  <h3>Mga Tagapagdala ng Bulaklak</h3>

  <div className="flower-bearers">
    <div>
      Erza Scarlet Mundo<br />
      Princess Yukie Palad
    </div>

    <div>
      Joanna Amber Cabillo
    </div>

    <div>
      Samantha Nicole Lu<br />
      Cecilia Fausto
    </div>
  </div>

</section>

{/* Gayak at Kulay */}
<section id="attire"className="attire-section">

  <h2>Gayak at Kulay</h2>
  <p className="attire-label">PORMAL</p>

  <div className="attire-grid">

    <div className="attire-card">
      <h3>Ninang</h3>
      <img src="/attire/Ninang.png" alt="Ninang attire" />
      <p>FILIPINIANA<br />O<br />MODERNONG FILIPINIANA</p>
    </div>

    <div className="attire-card">
      <h3>Ninong</h3>
      <img src="/attire/Ninong.png" alt="Ninong attire" />
      <p>BARONG<br />TAGALOG</p>
    </div>

    <div className="attire-card">
      <h3>Abay</h3>
      <img src="/attire/Abay.png" alt="Abay attire" />
     
    </div>

    <div className="attire-card">
      <h3>Kaibigan at Pamilya</h3>
      <img src="/attire/Guest.png" alt="Guest attire" />
     
    </div>

  </div>


<div className="attire-colors">
  <h3>Kulay ng Kasuotan<br />para sa lahat</h3>

  <div className="color-palette">
    <div className="color-item">
      <span style={{ backgroundColor: "#720D20" }} />
      <small>Burgundy</small>
    </div>

    <div className="color-item">
      <span style={{ backgroundColor: "#945B49" }} />
      <small>Brown</small>
    </div>

    <div className="color-item">
      <span style={{ backgroundColor: "#C87959" }} />
      <small>Terracotta</small>
    </div>

    <div className="color-item">
      <span style={{ backgroundColor: "#D29C91" }} />
      <small>Dusty Rose</small>
    </div>

    <div className="color-item">
      <span style={{ backgroundColor: "#E6B9B5" }} />
      <small>Blush</small>
    </div>
  </div>

  <p>
    Mangyaring sumunod sa itinakdang kulay ng kasuotan.
    Hinihiling po namin na iwasan ang pagsusuot ng maong
    na pantalon, shorts, t-shirt o polo shirt, rubber shoes
    at tsinelas.
  </p>
</div>


</section>

<GiftConfirmation />
<MemoriesSlideshow />

      <footer className="cover-footer">
        WITH LOVE, ANGELITO & KAIZA
      </footer>

    </main>
  );
}
