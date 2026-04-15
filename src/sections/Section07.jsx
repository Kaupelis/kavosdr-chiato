import dessertLeft from '../../Foto/original/ba70495bab276ffbe2cd81e8bf8af1e2a6f7a75f.png';
import dessertCenter from '../../Foto/original/77432b089d96ba8013dc5fce3bbf0c3b461c9cd9.png';
import dessertRight from '../../Foto/original/eb3074ea76f60bd4732fea88467d2fd29767f454.png';

const dessertItems = [
  {
    src: dessertLeft,
    alt: 'Person holding a cup with creamy foam',
    className: 'wide-left',
    hasPlay: false,
  },
  {
    src: dessertCenter,
    alt: 'Pouring silky milk foam into iced coffee',
    className: 'narrow-center',
    hasPlay: true,
  },
  {
    src: dessertRight,
    alt: 'Top view of whipped coffee foam swirl',
    className: 'wide-right',
    hasPlay: false,
  },
];

export default function Section07() {
  return (
    <section className="dessert page-block" aria-labelledby="dessert-title">
      <div className="dessert__head">
        <h2 id="dessert-title">Puta tirpstanti lyg desertas</h2>
        <p>Kavos puta – aksominė švelni lyg debesis saldžiai kremo skonio jau tavo puodelyje</p>
      </div>

      <div className="dessert__grid">
        {dessertItems.map((item, index) => (
          <figure className={`dessert__card dessert__card--${item.className}`} key={`${item.alt}-${index}`}>
            <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
            {item.hasPlay ? <span className="media-play" aria-hidden="true">▶</span> : null}
          </figure>
        ))}
      </div>
    </section>
  );
}
