export function Engineering() {
  return (
    <>
      <div className="engineering_container">
        <img
          src="https://static.igem.wiki/teams/5813/engineering/engineering-banner.webp"
          alt="engineering banner"
          className="engineering_banner"
        />
      </div>
      <section className="content__grid">
        <article className="content">
          <div className="description_container">
            <div>
              <h1 className="title__education" id="Overview">
                Overview
              </h1>
              <p className="subparagrath">
                Dengue and Zika are serious diseases that are spreading
                worldwide. Diagnosis is challenging due to the genetic
                similarity among these two viruses and to the similar symptoms
                (fever, muscle pain) caused by infection, however their outcome
                is different. Dengue can cause hemorrhagic fever leading to
                death while Zika can cause microcephaly during pregnancy.
                Currently, serological assays are non-specific, with
                cross-reaction between both Dengue and Zika antibodies,
                significantly hindering proper patient treatment and effective
                epidemiological control. With the aim to construct a diagnostic
                test for Zika and Dengue, we were inspired by the Dengue
                diagnostic kit that our group Rio_UFRJ_Brazil constructed in
                iGEM 2021. This kit was based on an ELISA test which is used as
                a bait to diagnose antibodies against Dengue in human serum from
                infected patients, a synthetic multiepitope protein. This
                protein owns antigenic epitopes from NS1 and Envelope proteins.
                NS1 circulates in human blood after Dengue infection, while E
                protein forms the outermost layer of Dengue virus which are the
                most immunogenic. Two multiepitope proteins were synthesized,
                DME-BR and DME-C which were able to detect both IgG and IgM
                dengue antibodies but showed limitations in sensitivity and
                selectivity. The problems observed with these two proteins were
                that some epitopes were Zika or SARS-Cov2 related. Although it
                did not cross react against Zika epitopes, it cross-reacted
                against human sera infected with SARS-CoV2. Also some epitopes
                were too short, which reduced the chance to be immunogenic. To
                increase selectivity and sensitivity we added some criteria in
                the selection of epitopes, such as the VaxiJen score (related to
                antigenicity), Gravy index (related to hydrophobicity), identity
                to Dengue, Zika, and SARS-Cov2, and the length of the epitopes.
              </p>
              <p className="subparagrath">
                The first protein that was modelled was ZME (that recognizes
                antibodies against Zika). With the lessons learnt from this
                protein, after analysis of results, another DME protein was
                modelled, to recognize antibodies against Dengue.
              </p>
              <p className="subparagrath">
                Protein structure studies were performed to understand their
                stability, folding, and epitope exposure, which are essential
                for designing a reliable and specific diagnostic system. Also,
                we could improve the epitopes selection method. These analyses
                generated important insights that guided improvements
                implemented in each subsequent cycle.
              </p>
              <div className="image__tag">
                <h1 className="title__education" id="First_DBTL_cycle.">
                  Cycle 1 - Molecular Dynamics
                </h1>
                <h2
                  className="paragraph__education"
                  id="Cycle 1.1 - ZME protein"
                >
                  Cycle 1.1 - ZME protein
                </h2>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/engineering/1.svg"
                    className="engineering_image_1"
                  />
                </div>
                <h2 className="paragraph__education" id="youth">
                  Cycle 1.2 - DME protein
                </h2>
                <img
                  src="https://static.igem.wiki/teams/5813/engineering/2.svg"
                  className="engineering_image_1"
                />
                <h1 className="title__education" id="Cycle_2_-_DME_protein">
                  Cycle 2 - DME protein
                </h1>
                <h2 className="paragraph__education" id="youth">
                  Cycle 2.1 - High isoelectric point and Alpha Fold 3’s scores
                </h2>
                <img
                  src="https://static.igem.wiki/teams/5813/engineering/3.svg"
                  className="engineering_image_1"
                />
              </div>

              <div className="notebook-button-container">
                <a href="/rio-ufrj-brazil/notebook">
                  <img
                    src="https://static.igem.wiki/teams/5813/engineering/bot-o-notebook-certo.svg"
                    alt="button"
                    className="button__image"
                  />
                </a>
              </div>

              <h2 className="paragraph__education" id="youth">
                Cycle 2.2 - Improvement Modeling of Chimeric Proteins
              </h2>

              <img
                src="https://static.igem.wiki/teams/5813/engineering/4.svg"
                className="engineering_image_1"
              />
              <div className="notebook-button-container">
                <a href="/rio-ufrj-brazil/model">
                  <img
                    src="https://static.igem.wiki/teams/5813/engineering/model-bot-o-certo.svg"
                    alt="button"
                    className="button__image"
                  />
                </a>
                <h2 className="paragraph__education" id="youth">
                  Cycle 2.3: Optimized selection of epitopes.
                </h2>

                <img
                  src="https://static.igem.wiki/teams/5813/engineering/5.svg"
                  className="engineering_image_1"
                />
              </div>
              <h2 className="paragraph__education" id="youth">
                Cycle 2.4 - Optimized selection of epitopes.
              </h2>

              <img
                src="https://static.igem.wiki/teams/5813/engineering/6.svg"
                className="engineering_image_1"
              />
              <div className="notebook-button-container">
                <a href="/rio-ufrj-brazil/software">
                  <img
                    src="https://static.igem.wiki/teams/5813/engineering/spftware-bot-o-certo.svg"
                    alt="button"
                    className="button__image"
                  />
                </a>
              </div>
            </div>
          </div>
        </article>

        <aside className="sidebar">
          <ul>
            <li>
              <a href="#Overview" className="sumario">
                Overview
              </a>
            </li>
            <li>
              <a href="#First_DBTL_cycle." className="sumario">
                Cycle 1 - Molecular Dynamics
              </a>
            </li>
            <li>
              <a href="#Cycle_2_-_DME_protein" className="sumario">
                Cycle 2 - DME protein
              </a>
            </li>
          </ul>
        </aside>
      </section>
    </>
  );
}
