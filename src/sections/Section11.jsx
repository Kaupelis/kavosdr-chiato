import AccessibleDetails from '../components/AccessibleDetails';

function FooterDesktop() {
  return (
    <div className="footer__grid desktop-only">
      <div className="footer__brand">
        <div className="footer__brand-logo" aria-label="CHIATO">CHiATO</div>
        <div className="footer__brand-rating">
          <span className="kd-stars" aria-hidden="true">★★★★★</span>
          <span>4.9</span>
        </div>
      </div>

      <div className="footer__col">
        <h3>Informacija</h3>
        <nav className="footer__links" aria-label="Information links">
          <a href="#">Apie mus</a>
          <a href="#">Privatumo politika</a>
          <a href="#">Taisyklės</a>
        </nav>
      </div>

      <div className="footer__col">
        <h3>Užsakymas</h3>
        <nav className="footer__links" aria-label="Order links">
          <a href="#">Užsakymo sekimas</a>
          <a href="#">Pristatymas ir siuntimas</a>
          <a href="#">Prekių grąžinimas</a>
        </nav>
      </div>

      <div className="footer__col">
        <h3>Kontaktai</h3>
        <div className="footer__contacts">
          <a href="tel:+37069944844">+370 699 44844</a>
          <a href="mailto:labas@kavosdraugas.lt">labas@kavosdraugas.lt</a>
          <a href="mailto:buhalterija@kavosdraugas.lt">buhalterija@kavosdraugas.lt</a>
          <span>Didmeninė prekyba</span>
        </div>
      </div>
    </div>
  );
}

function FooterMobile() {
  return (
    <>
      <div className="footer__brand mobile-only">
        <div className="footer__brand-logo" aria-label="CHIATO">CHiATO</div>
        <div className="footer__brand-rating">
          <span className="kd-stars" aria-hidden="true">★★★★★</span>
          <span>4.9</span>
        </div>
      </div>

      <div className="footer__accordion mobile-only">
        <AccessibleDetails className="footer__col" summary="Informacija">
          <nav className="footer__links" aria-label="Information links">
            <a href="#">Apie mus</a>
            <a href="#">Privatumo politika</a>
            <a href="#">Taisyklės</a>
          </nav>
        </AccessibleDetails>

        <AccessibleDetails className="footer__col" summary="Užsakymas">
          <nav className="footer__links" aria-label="Order links">
            <a href="#">Užsakymo sekimas</a>
            <a href="#">Pristatymas ir siuntimas</a>
            <a href="#">Prekių grąžinimas</a>
          </nav>
        </AccessibleDetails>

        <AccessibleDetails className="footer__col" summary="Kontaktai">
          <div className="footer__contacts">
            <a href="tel:+37069944844">+370 699 44844</a>
            <a href="mailto:labas@kavosdraugas.lt">labas@kavosdraugas.lt</a>
            <a href="mailto:buhalterija@kavosdraugas.lt">buhalterija@kavosdraugas.lt</a>
            <span>Didmeninė prekyba</span>
          </div>
        </AccessibleDetails>
      </div>
    </>
  );
}

export default function Section11() {
  return (
    <footer className="footer" aria-label="Footer">
      <div className="page-block">
        <FooterDesktop />
        <FooterMobile />
        <div className="footer__bottom">© 2023 Coffee Friend. All Rights Reserved</div>
      </div>
    </footer>
  );
}
