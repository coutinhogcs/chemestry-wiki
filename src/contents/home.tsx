import { useEffect, useState } from "react";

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
      <div className="header__home">
        <h1 className="component__header__text">
          Synthetic Biology <br />
          for Precision Diagnostics
        </h1>
        <img
          src="https://static.igem.wiki/teams/5813/home/home.webp"
          alt="imagem home"
          className="image__home"
        />
        <img
          src="https://static.igem.wiki/teams/5813/home/mosquito.webp"
          alt="Mosquito"
          className="mosquito"
        />
      </div>
      <div className="line"></div>
      <section className="content__container">
        <h2 className="text__component__begin">
          Dengue infects up to{" "}
          <strong style={{ color: "var(--secondary-color)" }}>
            400 million people every year
          </strong>
          , according to the World Health Organization (WHO)
        </h2>
      </section>
      <div className="grid_container_map">
        <div className="section_1">
          <h2 className="second__component__text">
            Climate change and El Niño phenomenon expand the survival of the
            Aedes aegypti mosquito,{" "}
            <b
              style={{
                background: "var(--primary-color)",
                color: "var(--secondary-color)",
              }}
            >
              accelerating the epidemic!
            </b>
          </h2>
        </div>
        <aside className="section_2">
          <img
            src="https://static.igem.wiki/teams/5813/home/gif-do-mapa.webp"
            alt="gif brazil"
            className="image__component_brasil"
          />
        </aside>
      </div>
      <section className="third__content__container">
        <div className="texto-sobreposto">
          <img
            src="https://static.igem.wiki/teams/5813/home/gif-do-brasil-ezgif-com-gif-to-webp-converter.webp"
            alt="cases"
            className="gif-background"
          />

          <h2 className="third__component__text">
            In 2025, the number of Arboviroses <br />
            cases in
          </h2>

          <h2 className="third__component__text__dinamic">
            {count.toLocaleString("pt-BR")}
          </h2>
        </div>
      </section>
      <div className="among_container">
        <h1 className="among__text">Among then ...</h1>
      </div>
      <div className="fourth__container">
        <div className="hands_douwn_container">
          <img
            src="https://static.igem.wiki/teams/5813/home/mao-esquerda-ezgif-com-crop.webp"
            alt="mao pra baixo"
            className="fourth__component__image"
          />
        </div>
        <img
          src="https://static.igem.wiki/teams/5813/home/bolinhas-homeee.svg"
          alt="teste"
          className="teste"
        />
        <div className="hands_up_container">
          <img
            src="https://static.igem.wiki/teams/5813/home/mao-direita-ezgif-com-crop.webp"
            alt="mao pra cima"
            className="hand_up"
          />
        </div>
      </div>
      <div className="main_five_container">
        <div className="five_container">
          <h1 className="five__text__component">
            With more{" "}
            <b
              style={{
                background: "var(--primary-color)",
                color: "var(--secondary-color)",
              }}
            >
              specific tests
            </b>
            , we help prevent outbreaks and better allocate public health
            resources.
          </h1>
          <h1 className="five__text__component">
            That's where Diag
            <b style={{ fontWeight: "700", color: "var(--secondary-color)" }}>
              Syn
            </b>{" "}
            comes into play — a solution that combines both specificity and
            sensitivity into one powerful tool for diagnosing arboviral
            diseases.
          </h1>
          <div className="moleculas-lado-a-lado">
            <img
              src="https://static.igem.wiki/teams/5813/home/multiepitope-protein-parte-1-1.webp"
              alt="Multi-epitope protein part 1"
              className="molecula-parte-1"
            />
            <img
              src="https://static.igem.wiki/teams/5813/home/multiepitope-protein-parte-2.webp"
              alt="Multi-epitope protein part 2"
              className="molecula-parte-2"
            />
            <img
              src="https://static.igem.wiki/teams/5813/home/img-3168.webp"
              alt="Multi-epitope protein part 3"
              className="molecula-parte-2"
            />
          </div>
          <h1 className="five__text__component">
            The Rio_UFRJ_Brazil team designed three{" "}
            <b
              style={{
                background: "var(--primary-color)",
                color: "var(--secondary-color)",
              }}
            >
              recombinant proteins
            </b>{" "}
            to serve as specific biomarkers for the serological diagnosis of
            Dengue, Zika, and Chikungunya.
          </h1>
        </div>
      </div>
      <div className="six_container">
        <div className="moleculas">
          <img
            src="https://static.igem.wiki/teams/5813/home/molecula3.webp"
            alt="ChickME card"
            className="molecula3"
          />
          <img
            src="https://static.igem.wiki/teams/5813/home/molecula2.webp"
            alt="ZME card"
            className="molecula2"
          />
        </div>
        <div>
          <img
            src="https://static.igem.wiki/teams/5813/home/molecula1.webp"
            alt="DME card"
            className="molecula1"
          />
        </div>
        <div className="text__six__component">
          <h1 className="text__six">
            The tool we have created can be used by any iGEM team to build{" "}
            <b
              style={{
                background: "var(--primary-color)",
                color: "var(--secondary-color)",
              }}
            >
              {" "}
              novel synthetic proteins
            </b>{" "}
            to be used for diagnostic tests.
          </h1>
        </div>
      </div>
      <div className="seven_container">
        <h1 className="seven__text">To learn more about our project... </h1>

        <section className="cards__group">
          <a href="/rio-ufrj-brazil/description">
            <img
              src="https://static.igem.wiki/teams/5813/home/botao-project-description.webp"
              alt="lampada"
              className="image__seven__component"
            />
          </a>
          <a href="/rio-ufrj-brazil/results">
            <img
              src="https://static.igem.wiki/teams/5813/home/botao-results.webp"
              alt="lampada"
              className="image__seven__component"
            />
          </a>
          <a href="/rio-ufrj-brazil/model">
            <img
              src="https://static.igem.wiki/teams/5813/home/botao-modeling.webp"
              alt="lampada"
              className="image__seven__component"
            />
          </a>
          <a href="/rio-ufrj-brazil/education">
            <img
              src="https://static.igem.wiki/teams/5813/home/botao-education.webp"
              alt="lampada"
              className="image__seven__component"
            />
          </a>
        </section>
        <div className="promo_video_container">
          <iframe
            title="Rio-UFRJ-Brazil: The Powerful Tests - OsirisRioUFRJ (2025) - Project Promotion [English]"
            src="https://video.igem.org/videos/embed/eg9GPYdcRfMms1z1SqiZ1w"
            allow="fullscreen"
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
            className="promo_video"
          ></iframe>
        </div>
      </div>
      <div className="line"></div>
    </main>
  );
}
