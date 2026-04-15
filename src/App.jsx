import Section01 from './sections/Section01';
import Section02 from './sections/Section02';
import Section03 from './sections/Section03';
import Section04 from './sections/Section04';
import Section05 from './sections/Section05';
import Section06 from './sections/Section06';
import Section07 from './sections/Section07';
import Section08 from './sections/Section08';
import Section09 from './sections/Section09';
import Section10 from './sections/Section10';
import Section11 from './sections/Section11';

const sections = [
  Section01,
  Section02,
  Section03,
  Section04,
  Section05,
  Section06,
  Section07,
  Section08,
  Section09,
  Section10,
  Section11,
];

export default function App() {
  return (
    <main className="page-shell" aria-label="CHIATO milkPLAY landing page">
      {sections.map((SectionComponent, index) => (
        <SectionComponent key={index} />
      ))}
    </main>
  );
}
