import Quate from "./Sections/Quate";
import Hero from "./Sections/Hero";
import Help from "./Sections/Help";
import Safe from "./Sections/Safe";
import Reviews from "./Sections/Reviews";
import Meet from "./Sections/Meet";
import Quate2 from "./Sections/Quate2";
import GetStarted from './Sections/GetStarted'
import FAQ from "./Sections/FAQ";
import FirstStep from "./Sections/FirstStep";
import Footer from "./Sections/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Quate/>
      <Help/>
      <Safe/>
      <Reviews/>
      <Meet/>
      <Quate2/>
      <GetStarted/>
      <FAQ/>
      <FirstStep/>
      <Footer/>
    </main>
  );
}