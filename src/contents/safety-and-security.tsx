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
              specific diagnostic of Dengue (DENV), Zika (ZIKV), and Chikungunya
              virus (CHIKV), without cross-reaction between them. Our kit is
              based on multiepitope proteins that can minimize cross-reactivity
              as the epitopes are finely selected and are specific to each
              virus. These proteins will be compütationally designed using
              various in silico approaches and heterologously expressed in
              Escherichia coll BL21 (DE3) using the pET28a(+) expression vector.
              Following this expression, the proteins will be purified by nickel
              affinity chromatography and used in an indirect ELISA assay,
              employing ZIKV-infected mouse serum samples and DENV-infected
              serum human samples to evaluate the test performance. Tests with
              CHIKV-infected serum will not be performed as CHKV belongs to
              safety group 3, which is not allowed in iGEM.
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
              in our laboratory, which has level 2 of biosecurity. We follow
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
              biosafety and a firefighter department and a hospital 200 meters
              away, so any accident, even having minimal chances of occurring,
              can have a quite fast response.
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
              level 2 laboratory. We also work with inactivated Dengue and Zika
              viruses. Both dengue and Zika viruses belong to risk group 2. We
              obtained human serum samples infected with DENV from our
              collaborators. Besides, all methodologies used in the project were
              carried out following the university's respective ethics
              committees. Dengue virus is only transmitted through mosquito
              bites, Zika virus can be transmitted by mosquito bites, and to a
              lesser extent by bodily secretion. To avoid contamination, these
              viruses were inactivated by heat by another laboratory group
              specialized in the virology field, with a protocol well
              established, and we received the virus samples already
              inactivated. Even so, the viruses we manipulated inside a BSL-2
              laminar flow, and the gloves and all the material used to
              manipulate were peeled off properly. Chikungunya virus was not
              used because Chikungunya virus (CHIKV) is a Risk Group 3 pathogen,
              a security-sensitive biological agent, and listed on the Australia
              Group control lists. Therefore, only the computational part was
              performed for it. So we will use an in silico approach to
              determine the interaction of this protein with known CHK
              antibodies.
            </p>
            <p className="subparagrath">
              We intend to use human serum samples from patients infected or not
              by dengue virus and mouse serum samples infected or not by zika
              virus. These sera will be used to test the sensitivity and
              sensibility of our indirect ELISA assays. These assays are
              essential to test if the multiepitope proteins we are designing
              are suitable and recognize antibodies against these viruses.
            </p>
            <p className="subparagrath">
              Human samples from DENV-infected patients and animal serum samples
              from ZIKV-infected Swiss mice are dangerous because staff members
              can accidentally inoculate the virus through inhalation or contact
              with exposed wounds. If this happens, it can trigger an immune
              response in the body of the staff member who handled these
              samples. Furthermore, there is another potential risk: the spread
              of the virus by this infected staff member. The serum samples,
              both human and mouse, were heat-inactivated at 56°C for 30
              minutes, and the virus should not be active; however, care is
              taken as if it were active.
            </p>
            <p className="subparagrath">
              Serum from Zika-infected mice was used because we did not have
              human serum from Zika-infected patients. This was our final
              choice, as an alternative to the non-animal method we considered
              was the use of monoclonal antibodies, which act similarly to
              antibodies from human serum. However, we were unable to find a
              commercial anti-Zika antibody or infected human sera.
            </p>

            <h1 className="spreading__container__text" id="animal-serum">
              Animal serum:
            </h1>
            <p className="subparagrath">
              The laboratory where the mice were infected has been credited by
              the Ethics Committee on the Use of Animals in Research of the
              Federal University of Rio de Janeiro. The research laboratory has
              followed the guidance from this committee. A specialist has taken
              care of the animals. The animal care is published in the published
              Nature Paper that describes infecting male Swiss mice with Zika
              virus -{" "}
              <a
                href="https://www.nature.com/articles/s41467-019-11866-7"
                target="_blank"
                rel="noopener noreferrer"
                className="text_ancor"
              >
                https://www.nature.com/articles/s41467-019-11866-7
              </a>
              . Male Swiss mice, male C57BL/6 mice from UFRJ animal facility
              were housed in groups of five per cage with free access to food
              and water, under a 12 h light/dark cycle, with controlled
              temperature and humidity. Mice Swiss animals were infected on the
              third day after birth with a dose of 1 x 10^6 of ZIKV (Brazilian
              strain from the Pernambuco case (KX197192)). 30 µL of Mock
              (conditioned medium from C6/36 cells cultured without the virus)
              was administered subcutaneously. 25 animals (12 positive and 12
              controls) were kept up to 28 days. At each time point (7, 14, 21,
              and 28 days post-infection) from 4-8 the animals were anesthetized
              intraperitoneally with a ketamine/xylazine solution (80 mg/kg
              ketamine and 10 mg/kg xylazine). Blood was then collected from the
              lateral tail vein. The vein was disinfected and punctured with a
              small-gauge needle or a lancet. In some animals, the submandibular
              (facial) vein was punctured using a lancet. In some cases, where
              the amount of sample was not enough (seven days after infection)
              animals received a cardiac puncture after euthanasia under deep
              anesthesia with Ketamine as shown above. The serum was obtained by
              centrifugation. The animals were euthanized after the end of
              experimentation. The serum samples were donated to us, while the
              animals were used for other scientific purposes by Prof. Juliana
              Clarke.
            </p>
            <p className="subparagrath">
              Therefore, these are the most suitable models to evaluate the
              efficacy of detecting ZIKV/DENV-specific antibodies using a
              serological test with the multiepitope protein developed by the
              research group.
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
                Freezing of human serum samples from DENV or ZIKV-infected
                patients until they are used in serological testing, for safe
                storage.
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
                    could be eventually horizontally transfered. The
                    multiepitope proteins could carry a virulence factor which
                    by the time is unknown, and they are being treated as BSL-2
                    to avoid risks.
                  </li>
                </ul>
              </li>
              <li>
                Mouse and human serum samples:
                <ul style={{ listStyleType: "disc", marginLeft: "20px" }}>
                  <li>
                    We will receive frozen serum samples. These samples could be
                    contaminated with viruses (especially DEN and ZIK) or other
                    virus such as HIV or SARS-CoV2, if poorly inactivated at 56
                    °C for 30 minutes before reaching us. Being contaminated,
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
                <li>
                  <a href="#animal-serum" className="sumario-subitem">
                    Animal serum:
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
