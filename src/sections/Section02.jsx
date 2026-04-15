import foamPlain from '../../Foto/files/image (20).png';
import foamSilky from '../../Foto/files/image 163.jpg';
import cryEmoji from '../../Foto/files/😭.png';

export default function Section02() {
  return (
    <section className="compare page-block" aria-labelledby="compare-title">
      <div className="compare__head">
        <h2 id="compare-title">Pavargai nuo prastos pieno putos?</h2>
        <p>Su milkPLAY kiekviena kava – it iš prabangaus kavos baro.</p>
      </div>

      <div className="compare__grid">
        <article className="compare-card">
          <div className="compare-card__circle">
            <img className="main" src={foamPlain} alt="Be milkPLAY putos pavyzdys" loading="lazy" decoding="async" />
            <img
              className="compare-card__emoji compare-card__emoji--left"
              src={cryEmoji}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
          </div>
          <h3>Be milkPLAY</h3>
          <p>Plona, greitai išnykstanti puta</p>
        </article>

        <article className="compare-card">
          <div className="compare-card__circle">
            <img className="main" src={foamSilky} alt="Su milkPLAY putos pavyzdys" loading="lazy" decoding="async" />
            <span className="compare-card__emoji compare-card__emoji--right" aria-hidden="true">😘</span>
          </div>
          <h3>Su milkPLAY 💕</h3>
          <p>Tiršta, kreminė, ilgai išliekanti puta</p>
        </article>
      </div>
    </section>
  );
}
