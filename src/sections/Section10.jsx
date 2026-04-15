import coffeePour from '../../Foto/original/397d9679a1d826e3b0b241223ef452b37df69260.png';
import colorPour from '../../Foto/original/09caacb1720033bbb0bb37b6f1dea9c924c6348e.png';
import whiteUnit from '../../Foto/original/93db9257f43c778254d4fced386e4456b948f763.png';
import duoUnits from '../../Foto/original/6a0ad7144ac8b225eb919869809587a1cb189fcd.png';

const socialItems = [
  { src: coffeePour, alt: 'Pouring coffee into a glass' },
  { src: colorPour, alt: 'Pouring milk into CHIATO milkPLAY on colorful set' },
  { src: whiteUnit, alt: 'White CHIATO milkPLAY with milk bottle' },
  { src: duoUnits, alt: 'Two CHIATO milkPLAY devices on marble countertop' },
];

export default function Section10() {
  return (
    <section className="social page-block" aria-labelledby="social-title">
      <div className="social__head">
        <div>
          <h2 id="social-title">Prisijunk prie #milkPLAY</h2>
          <p>
            Nori būti čia? Naudok #milkPLAY ir pažymėk <a href="#">@chiato_official</a>
          </p>
        </div>
        <button className="social__btn" type="button">Sek mus instagram</button>
      </div>

      <div className="social__grid">
        {socialItems.map((item) => (
          <figure className="social__card" key={item.alt}>
            <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
    </section>
  );
}
