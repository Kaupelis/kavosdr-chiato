import productBeige from '../../Foto/original/f64230713f36714bb66907805f45f91454336702.png';
import cardWarranty from '../../Foto/files/Icon.svg';
import cardReturn from '../../Foto/files/Icon (11).svg';
import cardPay from '../../Foto/files/Icon (10).svg';
import AccessibleDetails from '../components/AccessibleDetails';

const featureRows = [
  { icon: cardWarranty, text: '2 metų garantija' },
  { icon: cardReturn, text: 'Nemokamas grąžinimas' },
  { icon: cardPay, text: 'Saugus atsiskaitymas' },
];

export default function Section08() {
  return (
    <section className="product-detail page-block" aria-labelledby="product-detail-title">
      <div className="product-detail__panel">
        <div className="product-detail__grid">
          <div className="product-detail__gallery">
            <div className="product-detail__gallery-card">
              <div className="product-detail__brandmark" aria-hidden="true">CHiATO</div>
              <img
                src={productBeige}
                alt="CHIATO milkPLAY pieno plakiklis kreminės spalvos"
                width="1000"
                height="1000"
                decoding="async"
                loading="lazy"
              />
              <div className="product-detail__dots" aria-hidden="true">
                <span className="is-active" />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>

          <div className="product-detail__info">
            <h2 id="product-detail-title">CHiATO milkPLAY pieno plakiklis</h2>
            <div className="product-detail__price">
              <strong>34,90 €</strong>
              <del>49,90 €</del>
            </div>
            <div className="product-detail__rating" aria-label="4.9 out of 5 stars">
              <span className="kd-stars" aria-hidden="true">★★★★★</span>
              <span>+300 klientų</span>
            </div>

            <div className="product-detail__group">
              <div className="product-detail__label">Talpa</div>
              <div className="product-detail__options product-detail__options--sizes">
                <button type="button" className="select-card is-active">
                  <span className="select-card__icon" aria-hidden="true">▯</span>
                  <span>
                    <strong>Mažas</strong>
                    <small>330 ml</small>
                  </span>
                </button>
                <button type="button" className="select-card">
                  <span className="select-card__icon" aria-hidden="true">▯</span>
                  <span>
                    <strong>Didelis</strong>
                    <small>600 ml</small>
                  </span>
                </button>
              </div>
            </div>

            <div className="product-detail__group">
              <div className="product-detail__label">Kreminis</div>
              <div className="product-detail__swatches" aria-label="Color options">
                <button type="button" className="swatch is-beige is-active" aria-label="Cream" />
                <button type="button" className="swatch is-black" aria-label="Black" />
                <button type="button" className="swatch is-white" aria-label="White" />
                <button type="button" className="swatch is-green" aria-label="Green" />
              </div>
            </div>

            <button className="btn btn--primary product-detail__buy" type="button">Pirk dabar - 34,90 €</button>

            <div className="product-detail__features" aria-label="Purchase benefits">
              {featureRows.map((row) => (
                <div className="product-detail__feature" key={row.text}>
                  <img src={row.icon} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                  <span>{row.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="product-detail__accordions">
          <AccessibleDetails summary="Prekės aprašymas">
            <p>
              Daugiafunkcis automatinis pieno plakiklis šiltai ir šaltai putai, kakavai bei kasdieniams kavos
              gėrimams namuose.
            </p>
          </AccessibleDetails>
          <AccessibleDetails summary="Pristatymas ir grąžinimas">
            <p>Greitas pristatymas visoje Lietuvoje ir nemokamas grąžinimas per nurodytą terminą.</p>
          </AccessibleDetails>
          <AccessibleDetails summary="Garantija">
            <p>Taikoma 2 metų gamintojo garantija. Dėl pagalbos kreipkitės į klientų aptarnavimą.</p>
          </AccessibleDetails>
        </div>
      </div>
    </section>
  );
}
