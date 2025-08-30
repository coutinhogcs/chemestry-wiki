import { useEffect, useState } from "react";
// import { FiveComponent } from "../components_screens/five-component";
// import { FourthComponent } from "../components_screens/fourth-component";
// import { SevenComponent } from "../components_screens/seven-component";
// import { SixComponent } from "../components_screens/six-component";

export function Home() {
 const [count, setCount] = useState(0);
    const valorFinal = 1658878;

    useEffect(() => {
        const duracao = 10000;
        const incremento = Math.ceil(valorFinal / (duracao / 20));

        const intervalo = setInterval(() => {
            setCount((prev) => {
                const proximo = prev + incremento;
                if (proximo >= valorFinal) {
                    clearInterval(intervalo);
                    return valorFinal;
                }
                return proximo;
            });
        }, 20);

        return () => clearInterval(intervalo);
    }, []);

  return (
    <main className="main__home">
      <header className="header__home">
        <h1 className="component__header__text">Synthetic Biology <br />for Precision Diagnostics</h1>
        <img src="https://static.igem.wiki/teams/5813/home/home.webp" alt="imagem home" className="image__home" />
      </header>
      <img
        src="https://static.igem.wiki/teams/5813/home/mosquito.webp"
        alt="Mosquito"
        className="mosquito"
      />
      <div className="line"></div>
      <section className="content__container">
        <h2 className="text__component__begin">Dengue infects up to 400 million people every year,
          according to the <strong style={{ color: "var(--secondary-color)" }}>World Health Organization (WHO)</strong>
        </h2>
      </section>
      <section className="second__content__container">
        <h2 className="second__component__text">
          Climate change and El Niño phenomenon expand the survival
          of the Aedes aegypti mosquito,{" "}
          <span className="underline">accelerating the epidemic</span>
        </h2>
      <img src="src/public/images/gifbrazil.gif" alt="gif brazil" className="image__component_brasil" />
      </section>

      <section className="third__content__container">
            <div className="texto-sobreposto">
                <h2 className="third__component__text">In 2025, the number of Arboviroses <br />cases in</h2>
            </div>
            <img src="src/public/images/segundo-gif.gif" alt="cases" className="gif-background" />
            <h2 className="third__component__text__dinamic">{count.toLocaleString("pt-BR")}</h2>
        </section>
            <h1 className="among__text">Among then ...</h1>
        {/* <FourthComponent />
        <FiveComponent />
        <SixComponent />
        <SevenComponent />  */}
      <div className="line">
      </div>

    </main>
  );


  
}
