import spoonFoam from '../../Foto/original/1c9373e9b13b3316b40c2896a5ba5a99b2d473a1.png';
import icedCoffeePour from '../../Foto/original/1e4d3cbf6cadf8d96ce6858950172d4397fb3325.png';
import salterDrinks from '../../Foto/original/882a829271a0b8862b7636e3734af3ed7abeac6a.png';
import pinkButtonUnit from '../../Foto/original/cd4cea169df7f450ab200609dfed803c1920eb23.png';
import whiteCounterUnit from '../../Foto/original/93db9257f43c778254d4fced386e4456b948f763.png';
import cleanBrush from '../../Foto/original/47e5769242650c03e2dcb5a133e38d61bfb1bd7c.png';

const functionCards = [
  {
    title: '3 putų režimai',
    text: 'Pasirinkite tarp cappuccino (tiršta puta), latte (šilkinė puta), šaltos putos režimų pagal skonį.',
    image: spoonFoam,
    alt: 'Milk foam spoon above CHIATO milkPLAY',
  },
  {
    title: 'Šilta ar šalta? Tu renkiesi!',
    text: 'Plak šaltą pieno putą gaivinančiam kokteiliui arba karštą šilkinę kapučino putai.',
    image: icedCoffeePour,
    alt: 'Cream being poured into iced coffee',
  },
  {
    title: 'Kakavos režimas',
    text: 'Specialus režimas, kuris ne tik sušildo pieną, bet ir išmaišo kakavos miltelius be gumulėlių.',
    image: salterDrinks,
    alt: 'Hot chocolate and matcha drinks on kitchen counter',
  },
  {
    title: 'Greitis ir automatika',
    text: 'Vos 30 sekundžių iki tobulos putos. Automatiškai išsijungia, kai darbas baigtas.',
    image: pinkButtonUnit,
    alt: 'Pink CHIATO milkPLAY with finger pressing controls',
  },
  {
    title: 'Kompaktiškas dizainas',
    text: 'Užima mažai vietos, bet talpa pakankama 2-3 puodeliams pieno putos paruošti.',
    image: whiteCounterUnit,
    alt: 'White CHIATO milkPLAY on countertop with milk bottle',
  },
  {
    title: 'Lengva priežiūra',
    text: 'Nuimamas antgalis lengvam valymui. Indaplovei tinkamos dalys taupys jūsų laiką.',
    image: cleanBrush,
    alt: 'Bottle brush cleaning accessory under running water',
  },
];

export default function Section05() {
  return (
    <section className="functions page-block" aria-labelledby="functions-title">
      <div className="functions__head">
        <h2 id="functions-title">Funkcijos, kurios jus nustebins</h2>
      </div>

      <div className="functions__grid">
        {functionCards.map((card) => (
          <article className="function-card" key={card.title}>
            <div className="function-card__media">
              <img src={card.image} alt={card.alt} loading="lazy" decoding="async" />
            </div>
            <div className="function-card__body">
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
