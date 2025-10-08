import { Accordion } from "../components_screens/accordion";
export function Implementation() {
  return (
    <>
      <div className="implementation_container">
        <img
          src="https://static.igem.wiki/teams/5813/implementation/implementation-banner.webp"
          alt="implementation banner"
          className="implementation_banner"
        />
      </div>

      <section className="content__grid">
        <article className="content">
          <div className="image__tag">

            <h1 className="spreading__container__text" id="introduction">
              Introduction
            </h1>
            <p className="subparagrath">
              DiagSyn aims to serve the various layers of society, with rapid,
              specific, and accessible detection of arboviroses. Our kit
              identifies infections of Dengue and Zika, using multiepitope
              proteins that can recognize antibodies raised against these viruses
              by the ELISA method. Unlike other diagnostic kits, the use of
              DiagSyn avoids diagnostic errors and prevents cross-reaction between
              Dengue and Zika. Thanks to this, the patient can have a specific and
              safe treatment. Here you will see how our synthetic multiepitope
              proteins were constructed, how they will be applied, safety issues,
              novel opportunities, and challenges.
            </p>

            <h1 className="spreading__container__text" id="overview">
              Overview
            </h1>
            <p className="subparagrath">
              With global warming and a large mass of people moving between
              countries, infections by arboviruses worldwide have increased. Cases
              have been observed in Europe, such as Italy and France, while
              previously, infections were only observed in tropical and
              subtropical regions. Furthermore, in our country, Brazil, cases have
              increased in the last years (1,2). Diagnosis is initiated by the
              anamnesis conducted by a health professional, which can confuse the
              symptoms between Dengue and Zika. Besides, the existing diagnostic
              tests are neither sensitive nor specific enough, which generate
              false positive results, leading to a wrong diagnosis. The production
              of specific synthetic antigens that can recognize antibodies raised
              against these viruses with high sensitivity is important for an
              efficient treatment, assisting health professionals and patients in
              this process. Furthermore, the production of these proteins for
              low-cost kits will allow them to be used by everybody.
            </p>
            <img
              src="https://static.igem.wiki/teams/5813/implementation/figura-1-2.webp"
              alt="An integrated value chain fluxograma de produção"
              className="equacao_software_1"
            />
          </div>


          <div className="image__tag">
            <h1 className="spreading__container__text" id="application">
              Application
            </h1>
            <p className="subparagrath">
              DiagSyn uses a synthetic multiepitope protein produced from specific
              antigens of the Zika and Dengue 1 and 2 arboviruses, innovating the
              diagnostic market with greater sensitivity than current kits. Its
              commercialization allows the market to optimize its applications in
              diagnostic technologies, such as ELISA and rapid tests. Being
              low-cost, its application by the public health system is important,
              allowing global use between different social classes.
            </p>
          </div>

          <div className="image__tag">
            <h1 className="spreading__container__text" id="product-market-access">
              DiagSyn: Product Application and Market Access
            </h1>
            <p className="subparagrath">
              DiagSyn will be supplied in 96-well plates pre-coated with our
              high-specificity multi-epitope proteins. This ready-to-use
              formulation was developed to optimize the ELISA test workflow,
              ensuring rapid and sensitive results. To preserve diagnostic
              integrity and accuracy, we recommend application by specialized
              healthcare and research professionals who are proficient in
              immunoenzymatic techniques, such as Biomedical scientists,
              Biologists, Pharmacists, and Physicians. While standard tests cost
              around US$27.80, the DiagSyn is priced at about 18% of the usual
              test, costing US$10.59. This reduced cost broadens its application
              across various layers of society. It can be utilized in specialized
              centers like hospitals and healthcare clinics, effectively meeting
              high demand, as well as in Polyclinics and Basic Health Units
              (UBSs), reaching socially more vulnerable populations. The setting
              where it would be used has to be equipped with basic equipment such
              as a shaker incubator, automatic pipettes and tips, a microplate
              reader (ELISA plates spectrophotometer), clinical centrifute and a
              refrigerator. A plate washer can assist the process if many samples
              are to be developed per day.
            </p>
          </div>
          <div>
            <Accordion title="Kit and Its Use">
              <div className="image__tag">
                <h1 className="spreading__container__text" id="kit-composition">
                  Kit Composition
                </h1>
                <p className="subparagrath">The ELISA test kits contain:</p>
                <ul className="subparagrath">
                  <li>
                    A 96-well plate with the multi-epitope antigens conjugated to
                    the plate.
                  </li>
                  <li>Enzyme-linked detection antibody IgG or IgM.</li>
                  <li>TBS-T buffer solution.</li>
                  <li>
                    p-nitrophenyl phosphate (pNPP) as the chromogenic substrate.
                  </li>
                  <li>sodium hydroxide (NaOH) stop solution.</li>
                  <li>standard antigen.</li>
                  <li>BSA diluent.</li>
                  <li>Wash solution.</li>
                  <li>instruction manual.</li>
                </ul>
                <h1
                  className="spreading__container__text"
                  id="instructions-for-use"
                >
                  Instructions for Use
                </h1>
                <ul className="subparagrath">
                  <li>
                    1. Blood Collection: The healthcare professional collects
                    blood into a tube with a buffer (EDTA), preparing the blood
                    for centrifugation.
                  </li>
                  <li>
                    2. Sample Centrifugation: The laboratory responsible for
                    issuing the diagnostic report separates the serum by
                    centrifugation, which is used for ELISA analysis, and the
                    remaining biological material is correctly discarded.
                  </li>
                  <li>
                    3. Plate Planning: Plan the plate layout, including the blank,
                    positive control, negative control, and the standard. Samples
                    should preferably be run in duplicates or triplicates to
                    obtain more statistically significant data.
                  </li>
                  <li>
                    4. Pipetting: Pipette 50 ul of a serum dilution (1:50), the
                    blank, and the controls.
                  </li>
                  <li>5. Incubation: Incubate the plate for one hour.</li>
                  <li>
                    6. Washing: After incubation, wash the plate with TBS-T. This
                    begins by discarding the well contents onto an absorbent
                    paper, adding the TBS-T, and waiting until unbound proteins
                    are removed, ensuring the plates do not dry out during the
                    process. Next, tap the plate again on absorbent paper,
                    repeating the process 5 times. This step can be performed
                    manually or with a plate washer, depending on the laboratory's
                    infrastructure.
                  </li>
                  <li>
                    7. Secondary antibody: Add 50 µL of enzyme linked- anti IgG or
                    anti IgM secondary antibodies. Incubate for one hour and
                    repeat washing as in step 6.
                  </li>
                  <li>
                    8. Substrate addition: Add 200 µL of enzyme substrate and
                    incubate for 15 min.
                  </li>
                  <li>
                    9. Reading: After the enzymatic reaction time, take the plate
                    to the reader and read absorbance at 540 nm.
                  </li>
                  <li>
                    Result Interpretation: Read the results using the standard
                    curve derived from the added standard, leading to the final
                    result.
                  </li>
                </ul>
              </div>
            </Accordion>
            <Accordion title="DiagSyn Stability">
              <div className="image__tag">
                <ul className="subparagrath">
                  <li>
                    1. Stability Tests
                    <ul className="subparagrath">
                      <li>
                        Antibody Stability on the Plate: Periodic analyses are
                        performed under different storage conditions, varying
                        temperature and humidity over time. This evaluates whether
                        the immobilized antibodies maintain their binding capacity
                        to the antigen, measuring the binding response with
                        standard samples and plates.
                      </li>
                      <li>
                        Conjugate Reagent Stability: This ensures that the
                        enzyme-conjugated detection antibody remains stable and
                        functional, preserving the enzyme's catalytic activity
                        during storage and use.
                      </li>
                      <li>
                        Real-Time and Accelerated Assays: ELISA plate samples are
                        tested at different periods (days, weeks, months) and
                        under various conditions (elevated temperature for
                        accelerated testing) to monitor the degradation or loss of
                        activity in the conjugation and antigen-antibody reaction.
                      </li>
                    </ul>
                  </li>
                  <li>
                    2. Detection Limit Tests
                    <ul className="subparagrath">
                      <li>
                        Standard Curves (Limit of Quantitation): Serial dilutions
                        of a known antigen are prepared to construct a calibration
                        curve, allowing the determination of the lowest
                        concentration that generates a signal statistically
                        distinct from the blank.
                      </li>
                      <li>
                        Blank and Negative Control: Absorbance is evaluated
                        without the antigen, establishing the system's background.
                        The LOD (Limit of Detection) is generally calculated as
                        the average background plus 3 standard deviations.
                      </li>
                      <li>
                        Repeatability and Reproducibility (Precision): The Limit
                        of Detection must be consistent across multiple replicates
                        and independent experiments to validate the assay's
                        sensitivity.
                      </li>
                    </ul>
                  </li>
                </ul>
                <p className="subparagrath">
                  These tests are regulated by the National Brazilian Health
                  Surveillance Agency (Anvisa), through RDC 166/2017, which will
                  be maintained in specialized and accredited centers by the
                  agency, in order to obtain greater reliability of results and
                  ensure the safety of patients and professionals who will
                  manipulate the kit.
                </p>
              </div>
            </Accordion>
            <div className="image__tag">
            </div>
            <h1 className="spreading__container__text" id="main-benefits">
              Main benefits of DiagSyn:
            </h1>
            <ul className="subparagrath">
              <li>
                Safety in treatment: having a high sensitivity and speed in
                diagnosis, it allows health professionals to prioritize the time
                of attention to patient treatment, avoiding possible medication
                errors, increasing the chances of patient improvement;
              </li>
              <li>
                Accessibility: our bioinput has a safe and low-cost production.
                This allows our technology to be applied in the public health
                system, increasing access for low-income people and more remote
                places, situations that require greater attention from public
                health.
              </li>
              <li>
                Innovation in diagnosis: with its commercialization as a bioinput,
                it increases access to various diagnostic markets, enabling
                research in the field and innovating diagnostic techniques, such
                as with greater speed, sensitivity, and reduction of costs in
                diagnostics.
              </li>
            </ul>

            <h1 className="spreading__container__text" id="production">
              Production
            </h1>

            <img
              src="https://static.igem.wiki/teams/5813/implementation/figura-2-2.webp"
              alt="An integrated value chain fluxograma de produção"
              className="equacao_software_1"
            />
          </div>

          <h1
            className="spreading__container__text"
            id="integrated-value-chain"
          >
            An integrated value chain
          </h1>
          <p className="subparagrath">
            The production and delivery process of the DiagSyn bioinput was
            designed to ensure industrial efficiency, biotechnological quality,
            and accessibility for the end user, starting from manufacturing.
            Production begins in an industrial bacterial fermentation platform,
            where genetically modified *Escherichia coli* strains for
            heterologous protein expression are cultivated in bioreactors
            ranging from 50 to 500 liters. These bioreactors operate under
            automated control of temperature, pH, and aeration, ensuring optimal
            conditions for microbial growth and expression of multiepitope
            proteins specific to Dengue, Zika, and Chikungunya. Expression is
            induced by the controlled addition of IPTG, optimizing the
            production of high-quality proteins. After cultivation, the cells
            are harvested and undergo mechanical and chemical lysis, followed by
            purification through affinity chromatography (Ni-NTA), which enables
            the recovery of proteins with purity levels above 90%. Each
            production batch undergoes strict quality control testing, including
            identity analysis (Western Blot), purity (SDS-PAGE), and
            immunoenzymatic assays (ELISA), ensuring compliance with ANVISA
            standards and Good Manufacturing Practices (GMP). Once purification
            is complete, the proteins are batched and lyophilized, ensuring
            stability and extending product shelf life during storage and
            transport. The bioinput is then incorporated into the assembly of
            serological diagnostic kits, which include:
          </p>
          <ul className="subparagrath">
            <li>96-well plates pre-coated with multiepitope proteins;</li>
            <li>Washing and dilution buffer solutions;</li>
            <li>Positive and negative controls;</li>
            <li>
              A technical manual and user instructions for laboratory or field
              application.
            </li>
          </ul>
          <p className="subparagrath">
            The distribution logistics are structured into two complementary
            formats:
          </p>
          <ul className="subparagrath">
            <li>
              1. Complete laboratory diagnostic kit (ELISA format): intended for
              research laboratories, hospitals, and public health institutions,
              with a focus on specialized technical use.
            </li>
            <li>
              2. Field-ready rapid preparation kit: designed for primary
              healthcare units and field campaigns, containing lyophilized
              reagents and preloaded microwells, ready for use in locations with
              limited infrastructure.
            </li>
          </ul>
          <p className="subparagrath">
            Finally, the product is distributed to health centers, public and
            private institutions, NGOs, and epidemiological surveillance
            programs, with technical support and operational training provided
            by the DiagSyn team. This integrated chain of production, quality
            control, distribution, and application ensures that the bioinput
            reaches the end user with high quality and safety.
          </p>

          <h1 className="spreading__container__text" id="challenges">
            Challenges
          </h1>
          <p className="subparagrath">
            The implementation process of the DiagSyn bioinput may face
            challenges ranging from structural and economic limitations to
            complex regulatory barriers. Overcoming these obstacles is essential
            to ensure that the technology achieves its practical application
            safely, efficiently, and in compliance with current legal
            requirements in Brazil.
          </p>

          <h1
            className="spreading__container__text"
            id="limited-infrastructure"
          >
            Limited Infrastructure
          </h1>
          <p className="subparagrath">
            A large portion of endemic regions in Brazil—such as rural,
            riverside, and Northern and Northeastern localities—faces poor
            laboratory infrastructure, which hinders the rapid and accurate
            diagnosis of arboviral diseases. The lack of basic equipment
            (centrifuges, ELISA readers, freezers) and limited logistics for
            transporting and storing sensitive reagents compromise diagnostic
            accessibility. To address this limitation, DiagSyn was designed with
            a focus on portability and ease of use, employing lyophilized
            reagents and pre-coated microwell plates with multiepitope proteins,
            eliminating the need for complex equipment.
          </p>

          <h1 className="spreading__container__text" id="cost-scale-up">
            Production Cost and Scale-Up
          </h1>
          <p className="subparagrath">
            The transition from bench-scale to industrial-scale production
            represents one of the main cost and logistical challenges.
            Recombinant protein production requires sophisticated equipment
            (bioreactors, purification systems, and quality control facilities)
            and specialized personnel, which can increase the final product
            cost. The strategy to overcome this barrier includes using
            medium-scale modular bioreactors (50-500 L), enabling decentralized
            production in regional biotechnology hubs and reducing
            transportation and storage costs. Forming public-private
            partnerships (PPPs) with funding institutions such as Finep,
            Embrapii, and Faperj, as well as collaboration with startups like
            Detechta, can help share costs and accelerate industrialization.
            Using domestic raw materials and local suppliers also reduces
            dependence on imported reagents, while demand-based production
            prevents waste and optimizes resource investment.
          </p>

          <h1
            className="spreading__container__text"
            id="regulation-certifications"
          >
            Regulation and Certifications
          </h1>
          <p className="subparagrath">
            Among the most significant barriers is the regulatory approval
            process by Brazilian Health Regulatory Agency (ANVISA), which
            requires rigorous proof of product safety, efficacy, quality, and
            reproducibility. The submission of a diagnostic bioinput involves
            complex steps, including the preparation of a Product Technical
            Dossier (DTP), demonstration of Good Manufacturing Practices (GMP),
            and compliance with specific regulations such as RDC No. 36/2015 and
            RDC No. 206/2006, which establish the technical requirements for in
            vitro diagnostic products. Additionally, the bureaucratic process
            involves conducting controlled clinical trials, presenting technical
            and biosafety reports, and formally registering the manufacturer
            with ANVISA—a process that may take months to years for final
            approval. To overcome these barriers, we developed a regulatory plan
            consisting of:
          </p>

          <h1 className="spreading__container__text" id="regulatory-pathway">
            Regulatory Pathway
          </h1>
          <div className="image__tag">
            <img
              src="https://static.igem.wiki/teams/5813/implementation/figura-3-2.webp"
              alt="Regulatory Pathway fluxograma"
              className="equacao_software_1"
            />
          </div>

          <ul className="subparagrath">
            <li>
              Step 1: Submission of a provisional patent application to secure
              intellectual property protection prior to public disclosure and
              facilitate future partnerships.
            </li>
            <li>
              Step 2: Approval for research use, enabling pilot testing in
              university hospitals and accredited laboratories, supported by
              innovation hubs such as InovaUFRJ.
            </li>
            <li>
              Step 3: Implementation of Good Manufacturing Practices (GMP) and
              ISO 13485 certification, adapting facilities and processes to the
              required standards for medical and in vitro diagnostic devices.
            </li>
            <li>
              Step 4: Submission of the sanitary registration to ANVISA,
              accompanied by efficacy, specificity, and stability reports, as
              well as performance data obtained from clinical trials.
            </li>
          </ul>
          <p className="subparagrath">
            These measures aim not only to expedite the regulatory process but
            also to ensure credibility and transparency with regulatory agencies
            and potential investors. In summary, DiagSyn seeks to overcome
            structural limitations through a portable and accessible design,
            reduce costs via optimized production strategies and strategic
            partnerships, and address regulatory challenges through a solid
            technical and legal framework. The early adoption of good practices
            and the pursuit of national and international certifications
            position the product as an innovative, safe, and socially relevant
            biotechnological solution for arbovirus diagnosis in Brazil.
          </p>

          <h1 className="spreading__container__text" id="opportunities">
            Opportunities
          </h1>
          <p className="subparagrath">
            The global diagnostic market for arboviruses has shown growth in
            recent years, with around R$ 0.84 billion in 2024, having a
            perspective according to compound annual growth rate until 2029 of
            around R$ 1.14 billion. This increase is closely related to the rise
            in the incidence of cases in countries where they already occur and
            the emergence of new cases in less common countries, with causes
            already cited above 3,4,5. With the growing market, investment
            projects in the area may arise, both from public and private
            sources, as a way to increase competitiveness and accelerate the
            innovation process in the area. This enables investments in new
            research and the development of new tests, generating faster and
            safer tests for the population and, in many cases, more accessible
            to the population, expanding safe access to diagnosis and efficient
            treatment, universally. Furthermore, the emergence of new cases in
            places that did not have them it allows for national export to
            countries that do not have these tests, strengthening the domestic
            market for bioinputs for diagnosis, since the technology is
            Brazilian.
          </p>

          <h1
            className="spreading__container__text"
            id="perspectives-next-steps"
          >
            Perspectives and Next Steps
          </h1>
          <p className="subparagrath">
            The advancement of DiagSyn toward market readiness requires a
            structured sequence of technical, scientific, and regulatory
            validations:
          </p>

          <h1 className="spreading__container__text" id="clinical-testing">
            Clinical testing with human samples
          </h1>
          <ul className="subparagrath">
            <li>
              Collection and analysis of serum samples from patients infected
              with dengue, Zika, and chikungunya.
            </li>
            <li>
              Determination of sensitivity, specificity, and diagnostic accuracy
              indices, compared to standard methods (commercial ELISA and
              RT-PCR).
            </li>
            <li>Evaluation of potential cross-reactions among arboviruses.</li>
          </ul>

          <h1 className="spreading__container__text" id="pilot-testing">
            Pilot testing in partner laboratories
          </h1>
          <ul className="subparagrath">
            <li>
              Execution of field trials in public and university laboratories,
              such as those linked to the SUS or UFRJ.
            </li>
            <li>
              Collection of feedback from professionals regarding ease of use,
              response time, and practical applicability.
            </li>
            <li>
              Adjustments to design, reagents, and instructions based on results
              obtained.
            </li>
          </ul>

          <h1
            className="spreading__container__text"
            id="stakeholder-engagement"
          >
            Engagement with specific stakeholders
          </h1>
          <ul className="subparagrath">
            <li>
              Regulatory: Dialogue with ANVISA and State Health Departments to
              align the sanitary registration process.
            </li>
            <li>
              Industry and investors: Engagement with biotechnology startups
              (such as Detechta) and innovation funds to support production
              scale-up.
            </li>
            <li>
              Civil society and NGOs: Inclusion of organizations operating in
              endemic regions to validate the technology in local communities.
            </li>
          </ul>

          <h1
            className="spreading__container__text"
            id="protection-commercialization"
          >
            Protection and commercialization of the technology
          </h1>
          <ul className="subparagrath">
            <li>
              Formal filing of the complete patent (beyond the provisional one)
              to ensure intellectual property protection.
            </li>
            <li>
              Structuring of a technology licensing model or academic spinoff to
              enable sustainable commercial partnerships.
            </li>
          </ul>
          <div className="image__tag">

            <h1 className="spreading__container__text" id="market-implementation">
              Market implementation planning
            </h1>
            <ul className="subparagrath">
              <li>
                Initial small-scale production for research use and
                epidemiological surveillance, distributed through public programs.
              </li>
              <li>
                After ANVISA certification, expansion to national and
                international markets, prioritizing endemic tropical countries.
              </li>
            </ul>
            <p className="subparagrath">
              These stages consolidate DiagSyn's trajectory from an academic
              prototype to an applicable and scalable technology with direct
              public health impact. The combination of scientific validation,
              multisectoral engagement, and regulatory compliance ensures that the
              product not only reaches the market but does so safely, ethically,
              and sustainably—strengthening national biotechnology and improving
              arbovirus diagnostics in historically neglected regions.
            </p>
         


              <div className="container_model">
              <h1 className="spreading__container__text">References</h1>
              <p className="spreading__container__paragraph">
                1. WANG, H. et al. Assessing the global dengue burden: Incidence, mortality, and disability trends over three decades. PLoS Medicine, 2024. Available at: https://pmc.ncbi.nlm.nih.gov/articles/PMC11925280/ . Accessed on: 07 Sept. 2025.
            
              </p> 
               <p className="spreading__container__paragraph">
                2. EUROPEAN CENTRE FOR DISEASE PREVENTION AND CONTROL (ECDC). Dengue
                worldwide overview. Available at:
                https://www.ecdc.europa.eu/en/dengue-monthly . Accessed on: 07 Sept.
                2025.
              </p>
              <p className="spreading__container__paragraph">
                3. MORDOR INTELLIGENCE. Tamanho do mercado de testes de arbovírus e
                análise de participação - Relatório de pesquisa da indústria -
                Tendências de crescimento. Available at:
                https://www.mordorintelligence.com/pt/industry-reports/arbovirus-testing
                . Accessed on: 07 Sept. 2025.
              </p>
              <p className="spreading__container__paragraph">
                4. RESEARCH AND MARKETS. Arbovirus Testing - Global Strategic
                Business Report. Available at:
                https://www.researchandmarkets.com/reports/5139637/arbovirus-testing-global-strategic-business
                . Accessed on: 07 Sept. 2025.
              </p>
              <p className="spreading__container__paragraph">
                5. GRAND VIEW RESEARCH. Arbovirus Testing Market Size, Share |
                Industry Report, 2030. Available at:
                https://www.grandviewresearch.com/industry-analysis/arbovirus-testing-market-report
                . Accessed on: 07 Sept. 2025.
              </p> 
            </div>
          </div>

        </article>

        {/* Menu lateral */}
        <aside className="sidebar">
          <ul>
            <li>
              <a href="#overview" className="sumario">
                Overview
              </a>
            </li>
            <li>
              <a href="#application" className="sumario">
                Application
              </a>
              <ul className="subitems-list">
                <li>
                  <a href="#product-market-access" className="sumario-subitem">
                    DiagSyn: Product Application and Market Access
                  </a>
                </li>
              </ul>
            </li>
            <li>
              <a href="#main-benefits" className="sumario">
                Main benefits of DiagSyn
              </a>
            </li>
            <li>
              <a href="#production" className="sumario">
                Production
              </a>
            </li>
            <li>
              <a href="#challenges" className="sumario">
                Challenges
              </a>
              <ul className="subitems-list">
                <li>
                  <a href="#limited-infrastructure" className="sumario-subitem">
                    Limited Infrastructure
                  </a>
                </li>
                <li>
                  <a href="#cost-scale-up" className="sumario-subitem">
                    Production Cost and Scale-Up
                  </a>
                </li>
                <li>
                  <a
                    href="#regulation-certifications"
                    className="sumario-subitem"
                  >
                    Regulation and Certifications
                  </a>
                </li>
              </ul>
            </li>
            <li>
              <a href="#opportunities" className="sumario">
                Opportunities
              </a>
            </li>
            <li>
              <a href="#perspectives-next-steps" className="sumario">
                Perspectives and Next Steps
              </a>
            </li>
          </ul>
        </aside>
      </section >
      <div className="liners"></div>
    </>
  );
}
