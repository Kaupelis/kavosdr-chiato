import reviewVideoBox from '../../Foto/original/8b9b9d7516eb6fb391fcc8b62231a29235b9b91a.png';
import reviewVideoFoam from '../../Foto/original/9b9894cee5bdb7c7f541b4d05bac78f248774161.png';
import reviewVideoLid from '../../Foto/original/a4b563f4e71fe8933264c1647f2c78c1b3792be8.png';
import reviewPhotoPinkDevice from '../../Foto/original/871d4d18db3e65ae578e8b00748d62d377c4c422.png';
import reviewPhotoFoamCup from '../../Foto/original/52a52b9311e8b7826890a22acb4b9b596c8b4959.png';
import miniProduct from '../../Foto/files/pxaf4fsb 4/pxaf4fsb 4.png';
import AccessibleDetails from '../components/AccessibleDetails';

const reviewCards = [
  {
    type: 'video',
    media: reviewVideoBox,
    alt: 'Customer unboxing CHIATO milkPLAY package',
    quote:
      'Pirkau dovanų krikšto dukrai, kiek žinau, patenkinta, darosi visus savo tuos madingus kokteiliukus. Ačiū Kavos Draugo konsultantams už dovanos patarimą ir puikią dovaną.',
    name: 'Anelė G.',
    role: 'CHiATO blendPLAY nešiojamas blenderis',
  },
  {
    type: 'text',
    quote:
      'Labai fainas aparatas, visai kita kavos ir matchos gėrimo patirtis. Gerai išplaka ir karvės ir avižų pienus 🙂 džiaugiuosi šiuo pirkiniu!',
    name: 'Vytautė S.',
    role: 'CHiATO blendPLAY nešiojamas blenderis',
  },
  {
    type: 'text',
    quote:
      'Labai fainas aparatas, visai kita kavos ir matchos gėrimo patirtis. Gerai išplaka ir karvės ir avižų pienus 🙂 džiaugiuosi šiuo pirkiniu!',
    name: 'Vilgirdas O.',
    role: 'CHiATO milkPLAY automatinis-elektrinis pieno plakiklis',
  },
  {
    type: 'video',
    media: reviewVideoFoam,
    alt: 'Customer holding milk frother with dense foam',
    quote: '',
    name: '',
    role: '',
  },
  {
    type: 'video',
    media: reviewVideoLid,
    alt: 'Close-up top view of CHIATO milkPLAY lid and foam',
    quote: '',
    name: '',
    role: '',
  },
  {
    type: 'text',
    quote:
      'Suplaka geriau nei nebrangiausias kavos aparatas darbe, o kainuoja vos porą eur, labai pasiteisinęs pirkiniys',
    name: 'Gintaras V.',
    role: 'CHiATO milkPLAY automatinis-elektrinis pieno plakiklis',
  },
  {
    type: 'text',
    quote:
      'Super🙂prastai šios kainos kategorijos kavos aparatai tik suburbuliuoja pieno putą, todėl daug nesitikėjau. Bet mano nuostabai, įmanoma suplakti tą tikrą kreminės konsistencijos pieno putą lygiai taip pat kaip su profį aparatu.',
    name: 'Gintaras V.',
    role: 'CHiATO milkPLAY automatinis-elektrinis pieno plakiklis',
  },
  {
    type: 'text',
    quote:
      'Nesitikėjau, kad bus toks patogus ir dažnai naudojamas prietaisiukas, rekomenduoju❤',
    name: 'Vytautė S.',
    role: 'CHiATO blendPLAY nešiojamas blenderis',
  },
  {
    type: 'photo',
    media: reviewPhotoPinkDevice,
    alt: 'Pink CHIATO milkPLAY standing on countertop',
    quote: '',
    name: '',
    role: '',
  },
  {
    type: 'photo',
    media: reviewPhotoFoamCup,
    alt: 'Cup filled with milk foam on kitchen counter',
    quote: '',
    name: '',
    role: '',
  },
];

const faqs = [
  'Kiek laiko užtrunka supakavimas?',
  'Ar galima naudoti augalinį pieną?',
  'Ar prietaisą galima plauti indaplovėje?',
  'Ar galiu jame virti kavą?',
];

function ReviewMediaCard({
  image,
  alt,
  label = 'CHiATO milkPLAY automatinis-elektrinis pieno plakiklis',
  video = false,
}) {
  return (
    <article className={`review-card review-card--media ${video ? 'is-video' : ''}`}>
      <div className="review-card__media-wrap">
        <img src={image} alt={alt} loading="lazy" decoding="async" />
        {video ? <span className="media-play review-card__play" aria-hidden="true">▶</span> : null}
      </div>
      <div className="review-card__product-chip">
        <img src={miniProduct} alt="" aria-hidden="true" loading="lazy" decoding="async" width="480" height="480" />
        <span>{label}</span>
      </div>
    </article>
  );
}

function ReviewTextCard({ quote, name, role }) {
  return (
    <article className="review-card review-card--text">
      <p className="review-card__quote">{quote}</p>
      <h3>{name}</h3>
      <p className="review-card__role">{role}</p>
    </article>
  );
}

export default function Section09() {
  const desktopCards = reviewCards;
  const mobileCards = reviewCards.slice(0, 5);

  return (
    <>
      <section className="reviews page-block" aria-labelledby="reviews-title">
        <div className="reviews__head">
          <h2 id="reviews-title">Atsiliepimai liejasi</h2>
          <div className="reviews__rating-row">
            <span className="kd-stars" aria-hidden="true">★★★★★</span>
            <span>+300 klientų</span>
            <a href="#">Žiūrėti visus atsiliepimus (+300)</a>
          </div>
        </div>

        <div className="reviews__masonry desktop-only" aria-label="Customer review cards">
          {desktopCards.map((card, index) => {
            if (card.type === 'text') {
              return <ReviewTextCard key={`review-${index}`} {...card} />;
            }
            return (
              <ReviewMediaCard
                key={`review-${index}`}
                image={card.media}
                alt={card.alt}
                video={card.type === 'video'}
                label="CHiATO milkPLAY automatinis-elektrinis pieno plakiklis"
              />
            );
          })}
        </div>

        <div className="reviews__stack mobile-only" aria-label="Customer review cards">
          {mobileCards.map((card, index) => {
            if (card.type === 'text') {
              return <ReviewTextCard key={`m-review-${index}`} {...card} />;
            }
            return (
              <ReviewMediaCard
                key={`m-review-${index}`}
                image={card.media}
                alt={card.alt}
                video={card.type === 'video'}
                label="CHiATO milkPLAY automatinis-elektrinis pieno plakiklis"
              />
            );
          })}
          <button className="reviews__more-btn" type="button">Rodyti daugiau</button>
        </div>
      </section>

      <section className="faq page-block" aria-labelledby="faq-title">
        <div className="faq__grid">
          <div className="faq__lead">
            <h2 id="faq-title">Dažniausiai užduodami klausimai</h2>
            <p>Visa informacija, kurios gali prireikti prieš įsigyjant CHiATO milkPLAY</p>
          </div>

          <div className="faq__items">
            {faqs.map((question) => (
              <AccessibleDetails className="faq__item" summary={question} key={question}>
                <p>
                  milkPLAY sukurtas kasdieniam naudojimui namuose. Daugiau informacijos rasite produkto aprašyme
                  ir pristatymo sąlygose.
                </p>
              </AccessibleDetails>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
