import { FiveComponent } from "../components_screens/five-component";
import { FourthComponent } from "../components_screens/fourth-component";
import { SevenComponent } from "../components_screens/seven-component";
import { SixComponent } from "../components_screens/six-component";
import { ThirdComponent } from "../components_screens/third-component";

export function Home() {


  return (
    <main className="main__home">
      <h1 className="text-secao">Synthetic Biology <br />for Precision Diagnostics</h1>
      <img src="https://static.igem.wiki/teams/5813/home/home.webp" alt="imagem home" className="image__home" />
      <img
        src="https://static.igem.wiki/teams/5813/home/mosquito.webp"
        alt="Mosquito"
        className="mosquito"
      />
      <div className="line"></div>
      <div className="paragraph__container">
         <h1 className="first__text">Dengue infects up to 400 million people every year,
          according to the <b style={{ color: "var(--secondary-color)" }}>World Health Organization (WHO)</b>
        </h1>



        <div className="div__container">
          <section className="second__container">
            <h2 className="second__component__text">
              Climate change and El Niño phenomenon expand the survival
              of the Aedes aegypti mosquito,{" "}
              <span className="underline">accelerating the epidemic</span>
            </h2>
          </section>
          <div>
            <img src="src/public/images/gifbrazil.gif" alt="gif brazil" height={514} />
          </div>
        </div>

        <ThirdComponent />
        <FourthComponent />
        <FiveComponent />
        <SixComponent />
        <SevenComponent />
      </div>
      <div className="line"></div>
    </main>
  );
}
