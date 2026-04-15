import greenUnit from '../../Foto/original/1c4808b122233fce2fefe029b3acd02df67b8244.png';
import whiteUnit from '../../Foto/original/128b83f943671e020db6f2a0076e0c9af4258096.png';
import blackUnit from '../../Foto/original/3c161fe2eaae6cee2240b5574bff2ad8b007a79a.png';
import hotChocolateCircle from '../../Foto/files/image 166.jpg';
import matchaCircle from '../../Foto/files/image 168.jpg';
import icedCoffeeCircle from '../../Foto/files/image 167.jpg';

const products = [
  {
    key: 'green',
    image: greenUnit,
    title: 'CHiATO milkPLAY Limited Edition automatinis elektrinis pieno plakiklis – žalias',
    limited: true,
    price: '59,90 €',
    oldPrice: '8999.99',
    ratingCount: '435',
  },
  {
    key: 'white',
    image: whiteUnit,
    title: 'CHiATO milkPLAY Limited Edition automatinis elektrinis pieno plakiklis – Baltas',
    limited: true,
    price: '59,90 €',
    oldPrice: '8999.99',
    ratingCount: '435',
  },
  {
    key: 'black',
    image: blackUnit,
    title: 'CHiATO milkPLAY automatinis elektrinis pieno plakiklis – juodas',
    limited: false,
    price: '59,90 €',
    oldPrice: '',
    ratingCount: '435',
  },
];

const drinks = [
  {
    title: 'Karštas šokoladas',
    text: 'Tirštas, kreminės tekstūros karštas šokoladas be gumulėlių – specialus kakavos režimas.',
    image: hotChocolateCircle,
  },
  {
    title: 'Matcha latte',
    text: 'Žaliosios arbatos milteliai ir kreminė pieno puta sukuria harmoningą, energijos suteikiantį gėrimą',
    image: matchaCircle,
  },
  {
    title: 'Šaltas kokteilis',
    text: 'Šalta, puri puta ant ledinio kavos kokteilio – tobulas pasirinkimas karštą dieną.',
    image: icedCoffeeCircle,
  },
];

function ProductCard({ product }) {
  return (
    <article className="color-product-card">
      <div className="color-product-card__media">
        <img src={product.image} alt={product.title} loading="lazy" decoding="async" />
        <div className="color-product-card__brand" aria-hidden="true">CHiATO</div>
      </div>

      <div className="color-product-card__meta">
        <div className="color-product-card__rating">
          <span>4.9</span>
          <span className="kd-stars" aria-hidden="true">★★★★☆</span>
          <span>({product.ratingCount})</span>
          {product.limited ? <span className="color-product-card__limited">◔ Limited edition</span> : null}
        </div>
        <h3>{product.title}</h3>
        <div className="color-product-card__price-row">
          <strong>{product.price}</strong>
          {product.oldPrice ? <span className="color-product-card__discount">-99%</span> : null}
          {product.oldPrice ? <del>€ {product.oldPrice}</del> : null}
        </div>
        {product.oldPrice ? <div className="color-product-card__subprice">1kg kaina € 9999.99</div> : null}
        <button className="btn btn--primary color-product-card__btn" type="button">🛍 Pridėti į krepšelį</button>
      </div>
    </article>
  );
}

export default function Section06() {
  return (
    <>
      <section className="colors page-block" aria-labelledby="colors-title">
        <div className="colors__head">
          <h2 id="colors-title">Atraskite visas milkPlay spalvas</h2>
          <div className="colors__nav" aria-hidden="true">
            <span>‹</span>
            <span>›</span>
          </div>
        </div>

        <div className="colors__grid">
          {products.map((product) => (
            <ProductCard product={product} key={product.key} />
          ))}
        </div>
      </section>

      <section className="drinks page-block" aria-labelledby="drinks-title">
        <div className="drinks__panel">
          <div className="drinks__head">
            <h2 id="drinks-title">Karštas šokoladas, matcha latte ir daugiau</h2>
            <p>milkPLAY – ne tik kavai! Atraskite naujus gėrimus</p>
          </div>

          <div className="drinks__grid">
            {drinks.map((drink) => (
              <article className="drink-card" key={drink.title}>
                <div className="drink-card__circle">
                  <img src={drink.image} alt={drink.title} loading="lazy" decoding="async" />
                </div>
                <h3>{drink.title}</h3>
                <p>{drink.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
