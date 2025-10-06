export function Description() {
  return (
    <>
      <div className="project__description__container">
        <header>
          <img
            src="https://static.igem.wiki/teams/5813/projectdescription/banner-project-description.webp"
            alt="banner"
            className="banner__image"
          />
        </header>
        <section className="content__grid">
          <article className="content">
            <img
              src="https://static.igem.wiki/teams/5813/projectdescription/project-description.webp"
              alt="project-description"
              className="project__description__text"
            />
            <div className="container_description">
              <h1
                className="spreading__container__text"
                id="spreading__of__arboviruses"
              >
                Spreading of arboviruses
              </h1>
              <p className="spreading__container__paragraph">
                Global climate change is an undeniable modern reality,
                profoundly impacting the environment and, by extension, One
                Health—the interconnected health of people, animals, and our
                shared environment. Increasingly frequent extreme weather events
                (floods, hurricanes, heatwaves) significantly influence societal
                well-being. These environmental and social factors worsen
                infectious diseases by expanding vector-borne transmission
                areas. For instance, positive thermal anomalies have intensified
                dengue incidence, even in historically low-risk areas, leading
                to epidemic waves as Aedes vectors and arboviruses (Dengue,
                Zika, Chikungunya) spread to susceptible, unexposed populations.
                This underscores that the issue is a global concern, not just a
                local one.
              </p>
              <div className="image_container_description">
                <img
                  src="https://static.igem.wiki/teams/5813/projectdescription/description-image.webp"
                  alt="description"
                  className="image-description"
                />
                <p className="font__text">
                  Fig, 1. Arbovirus transmissions and Symptoms{" "}
                </p>
              </div>
              <h1
                className="spreading__container__text"
                id="arboviruses__and__travelers"
              >
                Arboviruses and travelers
              </h1>
              <p className="spreading__container__paragraph">
                According to the European Centre for Disease Prevention and
                Control (ECDC), there are typically several thousand imported
                dengue cases reported annually in the European Union and
                European Economic Area—most linked to travelers returning from
                endemic areas (e.g., Latin America or Southeast Asia) while
                Chikungunya and Zika are less frequently imported in comparison
                to dengue but still contribute notable numbers, particularly
                during outbreaks in the travelers regions of origin. We learnt
                that a famous virologist succumbed to a high fever and
                excruciating joint pain while working tirelessly on a research
                mission in the heart of the Amazon.
              </p>
              <p className="spreading__container__paragraph">
                The initial diagnosis at the rudimentary mission infirmary was
                Dengue, a common verdict in the region. However, despite
                treatment, her condition didn't improve. Weeks later, back at
                home, exhausted and still with persistent symptoms, a deeper
                analysis was needed to discard Zika as it can cause serious
                problems to the baby, as she was pregnant.{" "}
              </p>
              <p className="spreading__container__paragraph">
                The delayed diagnosis not only postponed her treatment but
                plunged her into profound anxiety and uncertainty regarding her
                baby's health, laying bare the tragic reality that diagnostic
                accuracy in scenarios of global climate change is a matter of
                life and death, where the expansion of arboviruses like Zika
                represents a growing and complex threat that transcends borders.
              </p>
              <h1
                className="spreading__container__text"
                id="current__diagnostic__tests"
              >
                Current diagnostic tests
              </h1>
              <p className="spreading__container__paragraph">
                Currently, viral detection relies on molecular assays (for the
                acute phase) that detect the viral RNA in the bloodstream and
                serological assays (for the convalescent phase) that recognize
                anti-viral IgM antibodies, which are the first to be produced
                during infection. In primary orthoflavivirus infections, IgM can
                typically be detected 3 to 6 days after symptom onset (WHO,
                2012), while as the immune response progresses, IgG antibodies
                are produced and begin to predominate in the plasma between 5 to
                10 days after infection onset.{" "}
              </p>
              <p className="spreading__container__paragraph">
                However, diagnosis is challenging due to the genetic similarity
                among Zika (ZIKV), Dengue (DENV), and Chikungunya (CHKV), which
                causes similar symptoms (fever, muscle pain) and leads to
                non-specific test results.
              </p>
              <img
                src="https://static.igem.wiki/teams/5813/projectdescription/table-one.webp"
                alt="table"
                className="table__image"
              />
              <p className="font__text__last">
                Table 1. Types of Diagnostic Tests
              </p>
              <h1 className="spreading__container__text" id="our__solution">
                Our solution
              </h1>
              <p className="spreading__container__paragraph">
                With the aim of reducing cross-reactivity in serological tests
                and achieving more reliable results, a first{" "}
                <strong>DiagSyn</strong> test was developed in the 2021 iGEM by
                our team, Rio_UFRJ_Brazil. In this test, a Dengue multiepitope
                protein was built, called Ammit, which is able to recognize
                human antibodies exclusively against dengue. To build this
                protein, we took advantage of a characteristic of B cells, which
                is their ability to recognize specific viral sequences called
                epitopes, in order to produce antibodies against them.{" "}
              </p>
              <p className="spreading__container__paragraph">
                Particularly, we used linear epitopes from NS1 and envelope
                proteins which are more antigenic. Through a DBTL cycle, which
                included a) design of the proteins, b) its expression and c)
                assay of the specificity and selectivity testing with Dengue
                infected sera, we realized that we could build a better protein
                with enhanced selectivity. In our new approach, we have
                incorporated the selection of epitopes using bioinformatic
                tools, by analyzing the length, homology to other flaviviruses
                and the gravy index, which can indicate the propensity to be
                immunogenic. We have also compared their homology to SARS-CoV-2,
                as this virus shares several epitopes to DENV. After selecting
                the most promising epitopes, we have sorted them arbitrarily to
                build a multiepitope protein using an array of different
                linkers.{" "}
              </p>
              <p className="spreading__container__paragraph">
                The derived proteins with the best physicochemical properties,
                structure, and molecular dynamics have been selected. Two Dengue
                proteins (DEME1 and DEME2) were selected. We have also increased
                the number of viruses to ZIKV and CHIKV. As a control, we have
                included a panflavivirus test which recognizes both ZIKA and
                DENGUE. This novel strategy enables the accurate detection of
                antibodies in infected patients, with high specificity, avoiding
                false positives caused by shared epitopes among these
                arboviruses. In this project, we have brought DiagSyn to a next
                level, <strong>DiagSyn2.0!.</strong>
              </p>
              <p className="spreading__container__paragraph">
                The tool we have created can be used by any iGEM team to build
                novel synthetic proteins to be used for diagnostic tests.
              </p>
              <p className="spreading__container__paragraph">
                We also successfully developed a board game and a opsonization
                game as educational tools to raise dengue fever awareness,
                between adults and children. Being aware of the burden of
                arboviral infections on health, we also wrote a recipe book,
                relating the major symptoms with nutrients that can alleviate
                and help prevent major symptoms, which will help patients to
                recover successfully.
              </p>
              <img
                src="https://static.igem.wiki/teams/5813/projectdescription/last.webp"
                alt="last"
                className="last__image"
              />
              <p className="font__text__last">
                Fig, 2. “Diagsyn arboviroses Brazil” bord game and “Antigen vs.
                Antibody” game{" "}
              </p>
              <a href="/rio-ufrj-brazil/education">
                <img
                  src="https://static.igem.wiki/teams/5813/projectdescription/button.webp"
                  alt="button"
                  className="button__image"
                />
              </a>
              <h1 className="spreading__container__text">References</h1>
              <p className="spreading__container__paragraph">
                TAY, Matthew Zirui; WIEHE, Kevin; POLLARA, Justin.
                Antibody-dependent cellular phagocytosis in antiviral immune
                responses. <strong>Frontiers in immunology</strong>, v. 10, p.
                332, 2019.
              </p>
              <p className="spreading__container__paragraph">
                <strong>World Health Organization</strong>. Handbook for
                clinical management of dengue. Geneva: WHO; 2012. YE, Jing et
                al. Immune evasion strategies of flaviviruses. Vaccine, v. 31,
                n. 3, p. 461-471, 2013.
              </p>
              <p className="spreading__container__paragraph">
                ZHANG, Xingcui et al. Structure and function of capsid protein
                in flavivirus infection and its applications in the development
                of vaccines and therapeutics.{" "}
                <strong>Veterinary research</strong>, v. 52, p. 1-14, 2021.
              </p>
            </div>
          </article>
          <aside className="sidebar">
            <ul>
              <li>
                <a href="#spreading__of__arboviruses" className="sumario">
                  Spreading of arboviruses
                </a>
              </li>
              <li>
                <a href="#arboviruses__and__travelers" className="sumario">
                  Arboviruses and travelers
                </a>
              </li>
              <li>
                <a href="#current__diagnostic__tests" className="sumario">
                  Current diagnostic tests
                </a>
              </li>
              <li>
                <a href="#our__solution" className="sumario">
                  Our solution
                </a>
              </li>
            </ul>
          </aside>
        </section>
      </div>
      <div></div>
    </>
  );
}
