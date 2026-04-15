import oatFoam from '../../Foto/files/image.png';
import soyFoam from '../../Foto/files/image (20).png';
import almondFoam from '../../Foto/files/image 165.jpg';
import cowFoam from '../../Foto/files/image (17).png';
import wheatIcon from '../../Foto/files/🌾.png';
import almondIcon from '../../Foto/files/Screenshot 2025-08-21 at 16.01.17 1.png';
import cowIcon from '../../Foto/files/🐄.png';
import matchaSwirl from '../../Foto/original/ea55502ada3cb03bd5cd9c8bf5153a731826c7dc.png';
import icedMatcha from '../../Foto/original/1e667ee1ac4e21e4e7cdfd0b3799934f14428e47.png';
import relaxedWoman from '../../Foto/original/d7f82cf5192fceefdd1b1c4ad37c739416e2818a.png';

const milkCards = [
  {
    title: 'Avižų pieno puta',
    image: oatFoam,
    icon: wheatIcon,
    stars: '★★★★★',
    starsClass: 'is-green',
  },
  {
    title: 'Sojų pieno puta',
    image: soyFoam,
    icon: wheatIcon,
    stars: '★★★★☆',
    starsClass: 'is-green',
  },
  {
    title: 'Migdolų pieno puta',
    image: almondFoam,
    icon: almondIcon,
    stars: '★★★★☆',
    starsClass: 'is-green',
  },
  {
    title: 'Karvės pieno puta',
    image: cowFoam,
    icon: cowIcon,
    stars: '★★★★★',
    starsClass: 'is-blue',
  },
];

const galleryItems = [
  { src: matchaSwirl, alt: 'Matcha latte bowl with silky foam', className: 'wide', hasPlay: false },
  { src: icedMatcha, alt: 'Iced matcha being poured into a glass', className: 'tall', hasPlay: true },
  { src: relaxedWoman, alt: 'Woman relaxing and drinking coffee at home', className: 'wide', hasPlay: false },
];

export default function Section04() {
  return (
    <>
      <section className="plantmilk page-block" aria-labelledby="plantmilk-title">
        <div className="plantmilk__panel">
          <div className="plantmilk__lead">
            <h2 id="plantmilk-title">Putoja net ir augalinis pienas!</h2>
            <p>
              milkPLAY suplaka augalinį pieną taip pat puikiai, kaip ir karvės. Dvigubas antgalis ir
              temperatūros valdymas užtikrina stabilią, gardžią putą.
            </p>
            <button className="btn btn--primary" type="button">Gauk -30% nuolaidą!</button>
          </div>

          <div className="plantmilk__grid">
            {milkCards.map((card) => (
              <article className="milk-foam-card" key={card.title}>
                <div className="milk-foam-card__image-wrap">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="milk-foam-card__image"
                    loading="lazy"
                    decoding="async"
                  />
                  <img
                    src={card.icon}
                    alt=""
                    aria-hidden="true"
                    className="milk-foam-card__icon"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3>{card.title}</h3>
                <div className={`milk-foam-card__stars ${card.starsClass}`} aria-label={`${card.title} rating`}>
                  {card.stars}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sweet-foam page-block" aria-labelledby="sweet-foam-title">
        <div className="sweet-foam__head">
          <h2 id="sweet-foam-title">Augalinė puta niekada nebuvo tokia saldi</h2>
          <p>Puraus kremo puta, tokia gardi, kad norisi semti šaukšteliu kaip desertą.</p>
        </div>

        <div className="sweet-foam__grid">
          {galleryItems.map((item, index) => (
            <figure className={`sweet-foam__card sweet-foam__card--${item.className}`} key={`${item.alt}-${index}`}>
              <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
              {item.hasPlay ? <span className="media-play" aria-hidden="true">▶</span> : null}
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
