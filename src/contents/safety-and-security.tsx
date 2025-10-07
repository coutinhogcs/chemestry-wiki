export function SafetyAndSecurity() {
  return (
    <>
      <div className="safety_banner_container">
        <img
          src="https://static.igem.wiki/teams/5813/safety/safety-baner.webp"
          alt="safety banner"
          className="safety_banner"
        />
      </div>
      <section className="content__grid">
        <article className="content">
          <div className="image__tag">
            <h1 className="spreading__container__text" id="Overview">
              Overview
            </h1>
            <p className="subparagrath">
              In this project, our goal is to design a serological test for
              specific diagnoses of Dengue (DENV), Zika (ZIKV), and Chikungunya
              virus (CHIKV), without cross-reaction between them. Our kit is
              based on multiepitope proteins that can minimize cross-reactivity
              as the epitopes are finely selected and are specific to each
              virus. These proteins will be computationally designed using
              various in silico approaches and heterologously expressed in
              Escherichia coll BL21 (DE3) using the pET28a(+) expression vector.
              Following this expression, the proteins will be purified by nickel
              affinity chromatography and used in an indirect ELISA assay,
              employing DENV-infected serum human samples to evaluate the test
              performance. Tests with ZIKV-infected human serum samples will not
              be performed because we didn’t get the samples and CHIKV-infected
              serum will not be performed as CHKV belongs to safety group 3,
              which is not allowed in iGEM.
            </p>
          </div>

          <div className="image__tag">
            <h1
              className="spreading__container__text"
              id="laboratory-safety-procedures"
            >
              Laboratory Safety Procedures
            </h1>
            <p className="subparagrath">
              Safety procedures are a crucial part of our project. Our team has
              put a lot of effort into keeping the safest environment possible
              in our laboratory, which owns biosecurity level 2. We follow
              safety measures which help mitigate potential risks. These include
              the use of personal protective equipment, proper handling of
              chemicals and correct waste disposal procedures, as described
              below.
            </p>

            <h1 className="spreading__container__text" id="lab-configuration">
              Lab configuration
            </h1>
            <p className="subparagrath">
              Our laboratory at UFRJ is equipped with a laminar flow hood, a
              chemical fume hood and all necessary safety equipment, such as
              personal protection and fire extinguishers. In addition, outside
              the lab we have an emergency shower. The university also has a
              biosafety and a firefighter department and a University Hospital
              200 meters away, so any accident, even having minimal chances of
              occurring, can have a quite fast response.
            </p>

            <h1 className="spreading__container__text" id="ppe">
              Personal Protective Equipment (PPE)
            </h1>
            <p className="subparagrath">
              In the laboratory space, the students need to follow safety
              protocols. These include wearing appropriate PPE, such as lab
              coats and gloves, not wearing open shoes and tying up our hair.
              These measures help to minimize risks of contamination and ensure
              safety of the students.
            </p>

            <h1 className="spreading__container__text" id="chemical-handling">
              Chemical Handling
            </h1>
            <p className="subparagrath">
              In our project, we use hazardous chemicals which may have
              potential risks to human health if mishandled. We were instructed
              on the correct procedures for handling these substances safely.
              The laboratory is also equipped with a chemical fume hood to
              ensure proper ventilation during their use.
            </p>

            <h1 className="spreading__container__text" id="waste-disposal">
              Waste Disposal
            </h1>
            <p className="subparagrath">
              Our team has been trained in proper waste disposal practices. We
              follow the biosafety department's rules, which include
              decontaminating waste and discarding correctly materials that have
              come into direct contact with microbiological agents.
            </p>

            <h1 className="spreading__container__text" id="microorganisms">
              Microorganisms
            </h1>
            <p className="subparagrath">
              Our lab work was done with E. coli (BL21-DE3). This species is
              present in iGEM’s white list and considered safe for a biosafety
              level 2 laboratory.
            </p>
            <p className="subparagrath">
              We also work with inactivated Dengue virus. Dengue viruses belong
              to risk group 2. We obtained human serum samples infected with
              DENV from our collaborators. Besides, all methodologies used in
              the project were carried out following the university's respective
              ethics committees. Dengue virus is only transmitted through
              mosquito bites. To avoid contamination, this virus was inactivated
              by heat by another laboratory group specialized in the virology
              field, with a protocol well established, and we received the virus
              samples already inactivated. Even so, the viruses we manipulated
              inside a BSL-2 laminar flow, and the gloves and all the material
              used to manipulate were peeled off properly.
            </p>
            <p className="subparagrath">
              Chikungunya virus was not used because Chikungunya virus (CHIKV)
              is a Risk Group 3 pathogen, a security-sensitive biological agent,
              and listed on the Australia Group control lists. Therefore, only
              the computational part was performed for it. So we will use an in
              silico approach to determine the interaction of this protein with
              known CHK antibodies. Due to the lack of human serum samples of
              the Zika virus, we will also use an in silico approach to
              determine the interaction of this protein with known antibodies.
            </p>
            <p className="subparagrath">
              We intend to use human serum samples from patients infected or not
              by dengue virus. These sera were inactivated at 65C for 30
              minutes, will be used to test the sensitivity and sensibility of
              our indirect ELISA assays. These assays are essential to test if
              the multiepitope proteins we are designing are suitable and
              recognize antibodies against these viruses.
            </p>
            <p className="subparagrath">
              Human samples from DENV-infected patients are dangerous because
              staff members can accidentally inoculate the virus through
              inhalation or contact with exposed wounds. If this happens, it can
              trigger an immune response in the body of the staff member who
              handled these samples. Furthermore, there is another potential
              risk: the spread of the virus by this infected staff member. The
              serum samples were heat-inactivated at 56°C for 30 minutes, and
              the virus should not be active; however, care is taken as if it
              were active.
            </p>
            <p className="subparagrath">
              Therefore, these are the most suitable models to evaluate the
              efficacy of detecting DENV-specific antibodies using a serological
              test with the multiepitope protein developed by the research
              group.
            </p>

            <h1
              className="spreading__container__text"
              id="measures-implemented"
            >
              Measures Implemented to Manage the Identified Risks
            </h1>
            <ul className="subparagrath">
              <li>
                Constant use of Personal Protective Equipment (PPE) during
                experiments, such as lab coats and gloves, is used.
              </li>
              <li>
                It is also essential to adhere to the laboratory's safety
                standards and established protocols. And in the event of a spill
                or accident involving acids, it is important to follow the
                laboratory's emergency procedures, such as notifying those
                responsible, using protective equipment and cleaning up safely.
              </li>
              <li>
                Team training in biosafety, especially measures to be taken in
                case of exposure or release;
              </li>
              <li>
                Constant supervision of undergraduate and graduate students by
                qualified faculty to avoid these risks;
              </li>
              <li>
                Freezing of human serum samples from DENV-infected patients at a
                -70C freezer with lock, until they are used in serological
                testing, for safe storage.
              </li>
              <li>
                E. coli samples harm could occur if:
                <ul style={{ listStyleType: "disc", marginLeft: "20px" }}>
                  <li>
                    E. coli samples are not treated with 1% hydrochloric acid
                    for at least 20 minutes to lower the pH and inactivate them
                    before disposal. After treatment, solids should be disposed
                    of in specific white bags marked as contaminated, for
                    possible infectious agents.
                  </li>
                  <li>
                    Use of PPE and safety training to avoid any accidents.
                  </li>
                  <li>
                    A spill of the E coli can occur if the container (falcon
                    tubes, petri dishes, etc) are broken. If a spill occurs the
                    area will be disinfected with 1% HCl .If the spill gets to
                    the skin, the area will be thoroughly washed with soap and
                    afterwards with ethanol. The bacteria we are using is
                    non-pathogenic (E. coli BL21 DE3) but the transformed strain
                    could be eventually horizontally transferred. The
                    multiepitope proteins could carry a virulence factor which
                    by the time is unknown, and they are being treated as BSL-2
                    to avoid risks.
                  </li>
                </ul>
              </li>
              <li>
                Human serum samples:
                <ul style={{ listStyleType: "disc", marginLeft: "20px" }}>
                  <li>
                    We will receive frozen serum samples. These samples could be
                    contaminated with viruses (especially DEN and ZIK) or other
                    viruses such as HIV or SARS-CoV2, if poorly inactivated at
                    56 °C for 30 minutes before reaching us. Being contaminated,
                    they can expose the handling person. As a good practice,
                    EPI´s will be used. If an accident occurs, such as exposure
                    to an open wound or aerosols, the person will be diagnosed
                    by the University's diagnosis center (NEEDIER) with rapid
                    tests for Dengue and Zika. As SARS-CoV-2 is still
                    circulating, they will also be diagnosed for COVID-19.
                  </li>
                  <li>
                    The samples may also be contaminated with bacteria from the
                    patients, or if they are not properly stored. The students
                    will be asked to be vaccinated with DPT vaccine (Diphtheria,
                    Tetanus, and Pertussis), which protects against three
                    serious bacterial diseases: diphtheria, tetanus, and
                    pertussis (whooping cough).
                  </li>
                  <li>
                    To avoid contamination of other people outside the lab, all
                    plastics, such as Eppendorf tubes, pipette tips and ELISA
                    plates will be disposed of in red bags, sterilized at 121
                    °C, 15–30 min, under pressure. and then taken to the
                    university's medical waste disposal. For surplus serum, the
                    serum will be treated with bleach or autoclaved, and then it
                    will be disposed at the University special liquid waste
                    disposal.
                  </li>
                </ul>
              </li>
            </ul>

            <h1 className="spreading__container__text" id="chemicals">
              Chemicals
            </h1>
            <p className="subparagrath">
              About chemicals, for electrophoresis we use Acrylamide
              (carcinogen) and ethidium bromide (mutagenic) for making the gel.
              Also use some corrosive chemicals such as Chloride Acid and
              methanol, which can cause small to medium skin lesions in case of
              direct contact with skin. But, even if these chemicals have
              considerable dangers, our PPE and safety training is sufficient to
              avoid any accidents.
            </p>
          </div>
        </article>
        {/* Menu lateral */}
        <aside className="sidebar">
          <ul>
            <li>
              <a href="#Overview" className="sumario">
                Overview
              </a>
            </li>

            <li>
              {/* Título Principal/Agrupador */}
              <a href="#laboratory-safety-procedures" className="sumario">
                Laboratory Safety Procedures
              </a>

              {/* Subtítulos visuais (Itens de 2º nível) */}
              <ul className="subitems-list">
                <li>
                  <a href="#lab-configuration" className="sumario-subitem">
                    Lab configuration
                  </a>
                </li>
                <li>
                  <a href="#ppe" className="sumario-subitem">
                    Personal Protective Equipment (PPE)
                  </a>
                </li>
                <li>
                  <a href="#chemical-handling" className="sumario-subitem">
                    Chemical Handling
                  </a>
                </li>
                <li>
                  <a href="#waste-disposal" className="sumario-subitem">
                    Waste Disposal
                  </a>
                </li>
                <li>
                  <a href="#microorganisms" className="sumario-subitem">
                    Microorganisms
                  </a>
                </li>
              </ul>
            </li>

            <li>
              <a href="#measures-implemented" className="sumario">
                Measures Implemented to Manage the Identified Risks
              </a>
            </li>

            <li>
              <a href="#chemicals" className="sumario">
                Chemicals
              </a>
            </li>
          </ul>
        </aside>
      </section>
      <div className="liners"></div>
    </>
  );
}
