import allProducts from '../../Foto/files/Group 233.png';
import saleBadge from '../../Foto/files/Group 41.png';
import bulletCheck from '../../Foto/files/Icon.png';
import warrantyIcon from '../../Foto/files/Icon.svg';
import returnIcon from '../../Foto/files/Icon (11).svg';
import payIcon from '../../Foto/files/Icon (10).svg';

function TrustItem({ icon, children }) {
  return (
    <div className="hero__trust-item">
      <img src={icon} alt="" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export default function Section01() {
  return (
    <>
      <header aria-label="Site header">
        <div className="kd-topbar desktop-only">
          <div className="page-block kd-topbar__inner">
            <nav className="kd-topbar__links" aria-label="Utility navigation">
              <a href="#">Track my order</a>
              <a href="#">For business</a>
              <a href="#">Blog</a>
            </nav>
            <div className="kd-topbar__meta">
              <span>500000 patenkintų klientų Europoje!</span>
              <span className="kd-stars" aria-label="5 stars">
                ★★★★★
              </span>
            </div>
          </div>
        </div>

        <div className="kd-header-main">
          <div className="page-block kd-header-main__inner">
            <a className="kd-brand" href="#" aria-label="Kavos Draugas home">
              <span className="kd-brand__mark" aria-hidden="true" />
              <strong className="kd-brand__text">
                <span>KAVOS</span>
                <span>DRAUGAS</span>
              </strong>
            </a>

            <nav className="kd-header-links desktop-only" aria-label="Primary links">
              <a href="#">Discounts <span className="kd-pill-new">New</span></a>
              <a href="#">Shops</a>
              <a href="#">Coffee subscription</a>
              <a href="#">2+2</a>
            </nav>

            <div className="kd-header-tools" aria-label="Header tools">
              <div className="kd-search desktop-search desktop-only">
                <span className="kd-search__icon" aria-hidden="true">⌕</span>
                <input type="search" placeholder="Search" aria-label="Search" />
              </div>
              <button className="kd-icon-btn desktop-only" type="button" aria-label="Wishlist">♡</button>
              <button className="kd-icon-btn" type="button" aria-label="Cart">
                🛍
                <span className="kd-icon-btn__badge" aria-hidden="true">2</span>
              </button>
              <button className="kd-icon-btn desktop-only" type="button" aria-label="Profile">👤</button>
              <button className="kd-icon-btn mobile-only" type="button" aria-label="Profile">◌</button>
              <button className="kd-icon-btn mobile-only" type="button" aria-label="Menu">☰</button>
            </div>
          </div>

          <div className="page-block kd-mobile-search mobile-only">
            <div className="kd-search">
              <span className="kd-search__icon" aria-hidden="true">⌕</span>
              <input type="search" placeholder="Search" aria-label="Search" />
            </div>
          </div>
        </div>

        <div className="kd-cats desktop-only" role="navigation" aria-label="Product categories">
          <div className="page-block kd-cats__inner">
            <a href="#">Coffee</a>
            <a href="#">Coffee machines</a>
            <a href="#">Brew ware</a>
            <a href="#">Dishware</a>
            <a href="#">Kitchen</a>
            <a href="#">Tea</a>
            <a href="#">Food</a>
            <a href="#">Care &amp; parts</a>
            <a className="is-accent" href="#">Outlet</a>
          </div>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="page-block hero__inner">
          <div className="hero__copy">
            <div className="rating-row" aria-label="Rated 4.9 from 435 reviews">
              <span className="kd-stars">★★★★★</span>
              <span>4.9 (435 atsiliepimai)</span>
            </div>
            <h1 id="hero-title" className="hero__title">
              Šilkinė pieno puta per 30 sekundžių <u>– dabar su -30% nuolaida!</u>
            </h1>

            <ul className="hero__benefits">
              <li><img src={bulletCheck} alt="" aria-hidden="true" />Keturį viename: daugiafunkcis pieno plakiklis</li>
              <li><img src={bulletCheck} alt="" aria-hidden="true" />Idealiai tinka 1–2 porcijoms</li>
              <li><img src={bulletCheck} alt="" aria-hidden="true" />Lengva prižiūrėti</li>
            </ul>

            <div className="hero__actions">
              <button className="btn btn--primary" type="button">Pirk už 34,90 €</button>
              <button className="btn btn--ghost" type="button">Daugiau</button>
            </div>
          </div>

          <div className="hero__visual" aria-hidden="true">
            <img
              className="hero__product"
              src={allProducts}
              alt="CHIATO milkPLAY pieno plakikliai keturių spalvų"
              width="605"
              height="494"
              decoding="async"
              fetchPriority="high"
            />
            <img
              className="hero__sale-badge"
              src={saleBadge}
              alt=""
              aria-hidden="true"
              width="92"
              height="92"
              decoding="async"
            />
            <aside className="hero__offer-card">
              <h3>Pasiūlymas ribotas!</h3>
              <p>Pasiūlymas galioja iki</p>
              <div className="hero__timer">🕒 2 d. 23:59:05 val.</div>
            </aside>
          </div>
        </div>
      </section>

      <div className="hero__trust" aria-label="Store guarantees">
        <div className="page-block hero__trust-inner">
          <TrustItem icon={warrantyIcon}>
            2 metų garantija
          </TrustItem>
          <TrustItem icon={returnIcon}>
            Nemokamas grąžinimas
          </TrustItem>
          <TrustItem icon={payIcon}>
            Saugus atsiskaitymas
          </TrustItem>
        </div>
      </div>
    </>
  );
}
