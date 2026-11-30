import HeroTwo from "./Components/HeroTwo/HeroTwo";
import Formations from "./Components/Formations/Formations";
import Contacts from './Components/Contacts/Contacts'
import ExperienceGrid from './Components/ExperienceGrid/ExperienceGrid'
import Footer from './Components/Footer/Footer'
import style from './Components/Contacts/style.module.css'

export default function Home() {
  return (
    <>
      <main id="contenu" tabIndex={-1} className="focus:outline-none">
        <HeroTwo/>
        <Formations/>
        <ExperienceGrid />
        <div className={style.decorationRight} aria-hidden="true"></div>
        <div className={style.decorationLeft} aria-hidden="true"></div>
        <Contacts/>
      </main>
      <Footer/>
    </>
  );
}
