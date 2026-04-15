import milkplayPair from '../../Foto/files/Group 281.png';
import saleBadge from '../../Foto/files/Group 230.png';
import step1 from '../../Foto/original/c9f3b30c007c43f9c84244fea70c6a306e5932bc.png';
import step2 from '../../Foto/original/f64805b6a87ecdbd7f0badc60f995f6c9e1853d5.png';
import step3 from '../../Foto/original/93db9257f43c778254d4fced386e4456b948f763.png';
import step4 from '../../Foto/original/bed82916e6316786762745ec93ad6a6d2401e417.png';

const steps = [
  { id: 1, image: step1, text: 'Įstatyk plakimo diską.' },
  { id: 2, image: step2, text: 'Įpilk šalto pieno' },
  { id: 3, image: step3, text: 'Paspausk ir luktelk, kol sustos.' },
  { id: 4, image: step4, text: 'Paruošk gėrimą ir mėgaukis!' },
];

const featureLeft = [
  { icon: '☕', title: 'Barista kokybė namuose', text: 'Profesionali puta be specialių įgūdžių' },
  { icon: '◷', title: 'Greita ir paprasta', text: 'Tobula puta vos per 30 sekundžių' },
];

const featureRight = [
  { icon: '🎉', title: 'Kiekvieną dieną – kita kava', text: 'Eksperimentuok su skirtingais gėrimais' },
  { icon: '◍', title: 'Sutaupyti pinigus', text: '+720 € kišenėje, atsisakius kavinių kavos!' },
];

function FeatureColumn({ items }) {
  return (
    <div className="features__list">
      {items.map((item) => (
        <article className="features__item" key={item.title}>
          <div className="features__icon" aria-hidden="true">{item.icon}</div>
          <div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Section03() {
  return (
    <>
      <section className="page-block how" aria-labelledby="how-title">
        <div className="how__inner">
          <div className="how__lead">
            <h2 id="how-title">Kaip tai veikia?</h2>
            <p>Keturi paprasti žingsniai iki tobulos pieno putos</p>
            <button className="btn btn--primary" type="button">Noriu milkPLAY dabar!</button>
          </div>

          <ol className="how__steps">
            {steps.map((step) => (
              <li className="how-step" key={step.id}>
                <span className="how-step__num">{step.id}.</span>
                <div className="how-step__image">
                  <img src={step.image} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                </div>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="features page-block" aria-labelledby="features-title">
        <div className="features__title">
          <h2 id="features-title">Su CHiATO milkPlay</h2>
        </div>

        <div className="features__layout">
          <FeatureColumn items={featureLeft} />

          <div className="features__products" aria-hidden="true">
            <img className="product-pair" src={milkplayPair} alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <img className="badge" src={saleBadge} alt="" aria-hidden="true" loading="lazy" decoding="async" />
          </div>

          <FeatureColumn items={featureRight} />
        </div>
      </section>
    </>
  );
}
