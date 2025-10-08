export function Entrepreneurship() {
  return (
    <>
      <header className="entrepreneurship__header__container">
        <img
          src="https://static.igem.wiki/teams/5813/entrepreneurship/entrepreneurship.webp"
          alt="entrepreneurship banner"
          className="entrepreneurship__banner"
        />
      </header>
      <section className="content__grid">
        <article className="content">
          <div className="description_container">
            <div className="image__tag">
              <h1 className="spreading__container__text" id="Our_mission">
                Our mission
              </h1>
              <p className="subparagrath">
                DiagSyn's mission is to develop accessible, accurate, and low-cost
                diagnostic solutions for arboviruses, reducing health
                inequalities, strengthening epidemiological surveillance, and
                fostering sustainable national innovation.
              </p>
              <img
                src="https://static.igem.wiki/teams/5813/entrepreneurship/fig-1.svg"
                alt="3Ws"
                className="palestra__image"
              />
            </div>
            <div className="image__tag">
              <h1 className="spreading__container__text" id="Unmet_needs">
                1. Unmet needs
              </h1>
              <p className="subparagrath">
                The arbovirus landscape in Brazil is characterized by high
                incidence rates and diagnostic complexity. In recent years, dengue
                alone has accounted for millions of cases per season, revealing a
                massive epidemiological burden on the healthcare system. This
                large volume poses a major logistical challenge: many
                municipalities lack laboratory infrastructure and depend on
                sending samples to specialized centers, a process that can take
                days—or even weeks—to yield results. Such delays make the
                diagnosis of little use for immediate clinical decision-making and
                undermine the effectiveness of epidemiological surveillance.
                Statistical models have shown that reporting delays are one of the
                factors that obscure the true dynamics of dengue epidemics in
                Brazil (ARAUJO JR., 2017).
              </p>
              <img
                src="https://static.igem.wiki/teams/5813/entrepreneurship/fig-6.svg"
                alt="3Ws"
                className="entrepreneurship_big_image1"
              />
              <p className="subparagrath">
                Furthermore, the serological diagnostic methods currently in use
                have certain limitations. Flaviviruses such as dengue and Zika
                share similar epitopes, which leads to the production of
                cross-reactive antibodies that hinder reliable differential
                diagnosis (i.e., false positives or ambiguous interpretations).
                Studies indicate that dengue IgM tests often react with other
                flaviviruses and require additional assays, such as PRNT, for
                confirmation (CDC, 2024). In particular, recent successful
                investigations using multiepitope proteins have demonstrated that
                it is possible to distinguish Zika infection serum from dengue
                with minimal cross-reactivity, confirming the technical
                feasibility of this approach to overcome one of the major
                weaknesses of current tests (NASCIMENTO, E., 2024).
              </p>
              <p className="subparagrath">
                As a result of these diagnostic shortcomings, patients experience
                delays in receiving appropriate treatment, increasing the risk of
                complications and sequelae. At the same time, the healthcare
                system loses efficiency: resources are spent on low-utility tests,
                and epidemiological surveillance becomes compromised. This
                convergence of factors—poor logistics, external dependence,
                cross-reactivity, and high costs—constitutes an urgent problem
                that demands innovative, distributed, and context-specific
                solutions tailored to Brazil’s tropical reality.
              </p>
            </div>
            <div className="image__tag">
              <h1 className="spreading__container__text" id="Empathy_Map">
                2. Empathy Map
              </h1>
              <p className="subparagrath">
                As a strategy to meet the real demands of the diagnostics market,
                we decided to understand what goes on in the mind of someone
                making decisions to solve the real problems of people suffering
                from diagnostic problems in Brazil. For this, we created a
                fictional persona to better understand the needs, challenges, and
                context of public health decision-makers in Brazil. This persona
                is not based on a real individual but was constructed using
                insights from literature, institutional reports, and general
                knowledge of public health systems.
              </p>
              <img
                src="https://static.igem.wiki/teams/5813/entrepreneurship/fig-3.svg"
                alt="3Ws"
                className="entrepreneurship_big_image1"
              />
              <p className="subparagrath">
                We define our persona as Dr. Carlos Henrique, a 48-year-old public
                health physician and specialist in disease control, working within
                Brazil’s Unified Health System (SUS). He plays a central role in
                the management of arbovirus control programs, maintaining
                professional ties with the Ministry of Health and collaborations
                with research institutions such as Fiocruz. Dr. Henrique is
                responsible for:
              </p>
              <div>
                <ul className="subtitle__text__educational">
                  <li>
                    Procuring diagnostic tests for diseases such as dengue, Zika,
                    and chikungunya.
                  </li>
                </ul>
                <ul className="subtitle__text__educational">
                  <li>
                    Implementing public health policies aimed at preventing and
                    controlling outbreaks.
                  </li>
                </ul>
                <ul className="subtitle__text__educational">
                  <li>
                    Monitoring and responding to epidemiological emergencies,
                    using data to guide interventions and protect the population’s
                    health.
                  </li>
                </ul>
              </div>
              <p className="subparagrath">
                We identified a range of recurring messages and pressures that
                would likely influence someone in Dr. Henrique’s position:
              </p>
              <div>
                <ul className="subtitle__text__educational">
                  <li>
                    Primary healthcare professionals often report difficulties
                    interpreting test results due to cross-reactivity among
                    arboviruses.
                  </li>
                </ul>
                <ul className="subtitle__text__educational">
                  <li>
                    International agencies such as PAHO and WHO emphasize the need
                    for highly specific and reliable diagnostic tools to inform
                    public health responses.
                  </li>
                </ul>
                <ul className="subtitle__text__educational">
                  <li>
                    State and municipal governments frequently demand affordable,
                    effective, and scalable diagnostic solutions that can be
                    integrated into routine surveillance.
                  </li>
                </ul>
                <ul className="subtitle__text__educational">
                  <li>
                    Researchers and startups present emerging diagnostic
                    technologies, seeking institutional support, validation, and
                    adoption.
                  </li>
                </ul>
              </div>
              <p className="subparagrath">
                This environment highlights the complexity of the decision-making
                space in which public health officials operate, balancing
                scientific rigor, operational feasibility, and societal needs.
              </p>
              <p className="subparagrath">
                Furthermore, Dr. Carlos Henrique is an active and pragmatic public
                health leader, whose actions and discourse reflect the
                responsibilities of someone managing arbovirus control programs at
                a national level. In this role, he would likely:
              </p>
              <div>
                <ul className="subtitle__text__educational">
                  <li>
                    Participate in public procurement processes, technical
                    advisory boards, and interministerial meetings, contributing
                    to decision-making on diagnostics and surveillance tools.
                  </li>
                </ul>
                <ul className="subtitle__text__educational">
                  <li>
                    Advocate for the adoption of nationally developed
                    technologies, as long as they meet rigorous standards of
                    quality, cost-effectiveness, and scalability.
                  </li>
                </ul>
                <ul className="subtitle__text__educational">
                  <li>
                    Promote the integration of data systems, diagnostic kits, and
                    field strategies, aiming to streamline responses to outbreaks.
                  </li>
                </ul>
                <ul className="subtitle__text__educational">
                  <li>
                    Prioritize clinically validated products with proven
                    reliability and potential for national-scale implementation
                    within the SUS.
                  </li>
                </ul>
              </div>
              <p className="subparagrath">
                This constructed profile helps us understand how innovation must
                align with institutional expectations, policy frameworks, and
                operational realities to gain traction in public health systems.
              </p>
            </div>
            <div className="image__tag">
              <h1 className="spreading__container__text" id="Market_Analysis">
                3. Market Analysis
              </h1>
              <h1
                className="spreading__container__text"
                id="Global_Arbovirus_Diagnostics_Market">
                Global Arbovirus Diagnostics Market
              </h1>
              <p className="subparagrath">
                The global arbovirus diagnostics market is estimated to reach
                approximately US$1.09 to 1.39 billion by 2025, with a significant
                share (around 50% to 60%) corresponding to serological solutions
                such as ELISA and rapid antibody/NS1 tests (Persistence Market
                Research, 2025; Mordor Intelligence, 2024). In Brazil, the in
                vitro diagnostics sector generated around US$4.2 billion in 2024,
                highlighting the country’s relevance in this market (Grand View
                Research, 2024). Furthermore, studies have pointed out important
                limitations in the sensitivity and specificity of currently
                available rapid tests, which justifies the demand for more robust,
                precise, and locally adapted alternatives, such as bio-based
                inputs produced nationally (Prado et al., SciELO, 2020).
              </p>
              <p className="subparagrath">
                Among the most commonly used tests, rapid tests (Lateral Flow
                Assays) are employed in the screening process, followed by ELISA
                and RT-PCR (Ministry of Health, 2025; Pan American Health
                Organization, 2025). This pattern is also observed in Latin
                American, African, Indian, Thai, and Eastern European countries.
                In contrast, wealthier nations begin their screening using RT-PCR,
                a more specific though more expensive method. These include
                primarily Japan, China, and the United States, followed by others
                such as France, Spain, and the United Kingdom, particularly in
                cases involving symptomatic travelers (Cattaneo P., 2025; Varghese
                J., 2023; European Commission, 2020).
              </p>
              <p className="subparagrath">
                The growing demand for tests with high specificity and sensitivity
                has made RT-PCR the gold standard in many countries. However,
                there remains a strong demand for more accessible methods capable
                of diagnosing multiple viruses simultaneously while being
                portable, thereby expanding access to remote areas (Mordor
                Intelligence, 2025).
              </p>
              <img
                src="https://static.igem.wiki/teams/5813/entrepreneurship/tabel-1.svg"
                alt="3Ws"
                className="entrepreneurship_table"
              />
              <h1
                className="spreading__container__text"
                id="Bioinputs_Applied_to_Serological_Diagnosis_of_Arboviruses_in_Brazil
               "
              >
                Bioinputs Applied to Serological Diagnosis of Arboviruses in
                Brazil
              </h1>
              <p className="subparagrath">
                The serology market for arboviruses in Brazil can be estimated at
                US$27.5 million (conservative scenario, 5% of the global market),
                US$44.0 million (realistic scenario, 8%), or up to US$66.0 million
                (optimistic scenario, 12%). Considering an initial market
                penetration of 2% to 8%, DiagSyn could capture between US$0.55
                million and US$5.28 million annually in its first years of
                commercialization (Persistence Market Research, 2025; Grand View
                Research, 2024). This range reinforces the product’s economic
                potential, provided that key challenges are overcome — regulatory
                (ANVISA registration), strategic (inclusion in public procurement
                and partnerships with Lacen and state health departments), and
                competitive (presence of established players such as Euroimmun and
                XGEN).
              </p>
              <p className="subparagrath">
                DiagSyn’s competitive advantage lies in its low production cost
                (R$120.39 per 96-reaction kit) compared to the projected selling
                price (R$480.80), enabling an attractive institutional negotiation
                margin and strong competitiveness against imported reagents.
              </p>
            </div>
            <div className="image__tag">
              <h1
                className="spreading__container__text"
                id="Market_Entry_Strategy "
              >
                4. Market Entry Strategy
              </h1>
              <h1 className="spreading__container__text" id="Beach_Head_Market ">
                Beach Head Market
              </h1>
              <img
                src="https://static.igem.wiki/teams/5813/entrepreneurship/beachead-stratagy.svg"
                alt="3Ws"
                className="entrepreneurship_big_image1"
              />
              <p className="subparagrath">
                The term “Beachhead Market” refers to the initial market segment
                that a company—especially a startup—chooses to enter and establish
                its presence when launching a new product or service. This market
                is a well-defined and accessible niche that allows the company to
                quickly generate initial revenue and build a solid foundation for
                later expansion into broader segments. The concept originates from
                a military strategy, where conquering a “beachhead” means securing
                a small, strategic territory to facilitate further advancement
                into enemy territory. In the business context, a beachhead market
                is a relatively small market with sufficient potential for
                sustainable growth, where the company can offer a differentiated
                solution and gain a competitive advantage.
              </p>
              <p className="subparagrath">
                Therefore, we adopted the beachhead strategy, focusing initial
                efforts on a niche with high potential for rapid access and
                scalability, and then expanding into broader segments.
              </p>
              <p className="subparagrath">
                In the first stage, market entry will occur through the bioinput
                market for diagnostics in Brazil. This segment shows strong
                growth, with annual rates exceeding 10–15%, and stands out for its
                high potential for innovation and sustainability. Brazil is
                recognized as a global leader in the adoption of bioinputs, which
                favors the acceptance of innovative biotechnological solutions
                such as the one proposed by DiagSyn.
              </p>
              <p className="subparagrath">
                The main strategic actions for this segment include:
              </p>
              <div>
                <ul className="subtitle__text__educational">
                  <li>
                    Positioning the multiepitope protein as an innovative bioinput
                    for diagnostic kit manufacturers, emphasizing its quality,
                    specificity, and ability to reduce cross-reactions.
                  </li>
                </ul>
                <ul className="subtitle__text__educational">
                  <li>
                    Obtaining specific certifications for bioinputs, in accordance
                    with the evolving Brazilian regulatory framework for the
                    sector.
                  </li>
                </ul>
                <ul className="subtitle__text__educational">
                  <li>
                    Establishing partnerships with companies and research centers
                    for joint development and technical validation.
                  </li>
                </ul>
                <ul className="subtitle__text__educational">
                  <li>
                    Participating in fairs, events, and national programs that
                    promote the bioinput sector—such as the Projeto Bioinsumos do
                    Brasil—to increase visibility and strengthen collaboration
                    networks.
                  </li>
                </ul>
              </div>
              <p className="subparagrath">
                These actions will enable DiagSyn to gain initial traction in a
                growing market, consolidate technical reputation, and open
                distribution channels and strategic partnerships.
              </p>
              <p className="subparagrath">
                In the second stage, we plan to enter the serological diagnostics
                market for arboviruses. This represents the natural application of
                the multiepitope protein, as it targets laboratories and
                institutions that perform serological testing and currently face
                significant limitations in specificity and sensitivity. Entering
                this market will make it possible to build a solid customer base,
                obtain clinical efficacy evidence, and facilitate product
                acceptance and recommendation.
              </p>
              <p className="subparagrath">
                The proposed actions for this phase include:
              </p>
              <div>
                <ul className="subtitle__text__educational">
                  <li>
                    Conducting clinical studies and validations in reference
                    laboratories to demonstrate product superiority over
                    conventional methods.
                  </li>
                  <li>
                    Providing pilot kits to public and private laboratories to
                    collect feedback and make product adjustments.
                  </li>
                  <li>
                    Developing technical materials and training programs to build
                    user confidence and strengthen trust in the technology.
                  </li>
                  <li>
                    Implementing targeted commercial actions for regional
                    laboratories and hospitals located in areas with high
                    arbovirus incidence.
                  </li>
                </ul>
              </div>
              <p className="subparagrath">
                The strategy of entering through the Brazilian bioinput market
                leverages the sector’s rapid growth and favorable regulatory
                environment, enabling technical validations and strategic
                partnerships with lower competitive barriers. This approach
                strengthens DiagSyn’s credibility, facilitates access to
                innovation funding and programs, reduces risks, and creates a
                competitive advantage for future expansion.
              </p>
              <p className="subparagrath">
                Thus, the gradual and progressive approach maximizes the chances
                of success and establishes DiagSyn as an innovative, high-impact
                bioinput in the diagnostic sector.
              </p>
            </div>
            <div className="image__tag">
              <h1
                className="spreading__container__text"
                id="Technology_Description "
              >
                5. Technology Description
              </h1>
              <p className="subparagrath">
                DiagSyn is an innovative diagnostic kit developed for the
                differential detection of dengue, Zika, and chikungunya. It
                employs specific multiepitope proteins as biomarkers, applied to
                96-well plates, ensuring high throughput, accuracy, and low
                production cost. Unlike current diagnostic methods—which often
                suffer from low specificity, high costs, and logistical
                delays—DiagSyn was designed to be portable, accessible, and
                nationally produced, directly addressing the needs of endemic
                regions in Brazil and other tropical countries.
              </p>
              <p className="subparagrath">Main advantages of DiagSyn:</p>
              <div>
                <ul
                  className="subtitle__text__educational"
                  style={{ color: "#1F7559" }}
                >
                  <li>
                    <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                      Accessibility
                    </span>
                    : Simplified, low-cost production enables use in basic
                    healthcare units, medical missions, and communities with
                    limited infrastructure.
                  </li>
                  <li>
                    <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                      Accuracy
                    </span>
                    : Specific biomarkers reduce false diagnoses commonly observed
                    in serological tests.
                  </li>
                  <li>
                    <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                      Versatility
                    </span>
                    : A single kit detects dengue, Zika, and chikungunya, and can
                    be adapted for other pathogens in the future.
                  </li>
                  <li>
                    <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                      Reliability
                    </span>
                    : Provides confidence to physicians and patients by delivering
                    more trustworthy and reproducible results.
                  </li>
                  <li>
                    <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                      Adaptability
                    </span>
                    : Designed for use in both standard laboratory settings and
                    field conditions.
                  </li>
                  <li>
                    <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                      National Product
                    </span>
                    : Reduces dependence on expensive and logistically complex
                    imported kits.
                  </li>
                  <li>
                    <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                      Scalability
                    </span>
                    : Structured for large-scale production and integration into
                    public health programs.
                  </li>
                </ul>
              </div>
              <p className="subparagrath">
                DiagSyn is more than a biomedical innovation — it is a practical,
                accessible, and scientifically validated solution, capable of
                transforming the diagnostic landscape of arboviral diseases in
                Brazil.
              </p>
              <p className="ancor__education">
                Please click the links below to learn more:{" "}
                <a
                  href="https://2025.igem.wiki/rio-ufrj-brazil/implementation"
                  target="_blank"
                  className="ancor__education"
                >
                  [link]
                </a>
              </p>
            </div>
            <div className="image__tag">
              <h1 className="spreading__container__text" id="SWOT_Analysis ">
                6. SWOT Analysis
              </h1>
              <p className="subparagrath">
                The SWOT analysis is a strategic tool that allows for a structured
                assessment of the internal and external factors influencing a
                product or project. It is composed of four dimensions: strengths,
                which represent internal differentiators and competitive
                advantages; weaknesses, which indicate limitations and areas that
                need improvement; opportunities, related to favorable external
                conditions such as market trends, technological advancements, and
                social demands; and threats, which involve external risks such as
                competition, regulatory barriers, or environmental changes.
              </p>
              <p className="subparagrath">
                This analysis has enabled us to identify growth opportunities, as
                it connects the product’s strengths to market needs, while also
                exploring unmet gaps and planning actions to enhance the product’s
                competitiveness and relevance.
              </p>
              <img
                src="https://static.igem.wiki/teams/5813/entrepreneurship/fig-2.svg"
                alt="3Ws"
                className="entrepreneurship_table"
              />
            </div>
            <div className="image__tag">
              <h1
                className="spreading__container__text"
                id="Canvas_value_proposition "
              >
                7. Canvas Value Proposition
              </h1>
              <p className="subparagrath">
                The SWOT analysis is a strategic tool that allows for a structured
                assessment of the internal and external factors influencing a
                product or project. It is composed of four dimensions: strengths,
                which represent internal differentiators and competitive
                advantages; weaknesses, which indicate limitations and areas that
                need improvement; opportunities, related to favorable external
                conditions such as market trends, technological advancements, and
                social demands; and threats, which involve external risks such as
                competition, regulatory barriers, or environmental changes.
              </p>
              <p className="subparagrath">
                This analysis has enabled us to identify growth opportunities, as
                it connects the product’s strengths to market needs, while also
                exploring unmet gaps and planning actions to enhance the product’s
                competitiveness and relevance.
              </p>
              <img
                src="https://static.igem.wiki/teams/5813/entrepreneurship/fig-4.svg"
                alt="3Ws"
                className="entrepreneurship_big_image"
              />
            </div>
            <div className="image__tag">
              <h1 className="spreading__container__text" id="Value_Chain ">
                8. Value Chain
              </h1>
              <p className="subparagrath">
                The DiagSyn value chain was designed to clearly demonstrate how
                each stage — from initial research to practical field application
                — contributes to transforming the idea into a real product with
                social, scientific, and economic impact. This structure allows for
                a comprehensive view of the entire development flow, highlighting
                the value added at each phase — whether through technological
                innovation, scientific validation, regulatory feasibility,
                production scalability, accessibility in public health, or
                contributions to sustainability.
              </p>
              <p className="subparagrath">
                Thus, the following table systematically presents how DiagSyn is
                consolidated as a comprehensive solution for arbovirus diagnosis.
              </p>
              <img
                src="https://static.igem.wiki/teams/5813/entrepreneurship/table-2.svg"
                alt="3Ws"
                className="entrepreneurship_table"
              />
            </div>
            <div className="image__tag">
              <h1 className="spreading__container__text" id="Poterntial_Clients">
                9. Potential Clients
              </h1>
              <p className="subparagrath">
                DiagSyn presents broad potential for application in diagnostic
                tests (such as ELISA and lateral flow), vaccine production, and
                laboratory research. Its technical differentiation and national
                origin make it highly attractive to various market segments.
              </p>
              <p className="subparagrath">
                The main potential clients include biotechnology companies and
                diagnostic kit manufacturers seeking specific and affordable
                bioinputs; public institutions and research centers interested in
                reliable solutions for R&D and scientific validation; government
                agencies such as the SUS (Brazilian Unified Health System) and the
                Ministry of Health, which require effective technologies for
                epidemiological surveillance; hospitals and clinical laboratories
                demanding higher precision in differential diagnostics; and
                laboratory reagent suppliers that could incorporate it into their
                commercial portfolios.
              </p>
              <p className="subparagrath">
                With this profile, DiagSyn is strategically positioned as an
                innovative and scalable solution, capable of meeting technical,
                scientific, and institutional needs in both national and
                international markets that are currently underserved in specific
                inputs for arbovirus diagnostics.
              </p>
              <img
                src="https://static.igem.wiki/teams/5813/entrepreneurship/table-3.svg"
                alt="3Ws"
                className="entrepreneurship_table"
              />
            </div>
            <div className="image__tag">
              <h1 className="spreading__container__text" id="PESTEL_Analysis ">
                10. PESTEL Analysis
              </h1>
              <p className="subparagrath">
                The PESTEL analysis is an important method used to evaluate the
                factors that may affect the launch of a product, a company, or an
                organization, as well as its consolidation and expansion in the
                market. Therefore, it is essential to understand how the market
                operates through the analysis of six key dimensions: Political
                (P), Economic (E), Social (S), Technological (T), Environmental
                (E), and Legal (L) — collectively known as PESTEL.
              </p>
              <ul className="subparagrath" style={{ color: "#1F7559" }}>
                <li>
                  <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                    POLITICAL
                  </span>
                  - Political dynamics can significantly influence the development
                  and market entry of bioinputs. Factors such as national
                  political instability, ideological oppositions leading to
                  regulatory barriers, and international uncertainties may hinder
                  technological advancements in this sector. However, the
                  introduction of Law No. 15,070/2024 in Brazil has been pivotal,
                  providing clear classifications for bioinputs, updating their
                  definitions, and establishing guidelines for production, use,
                  registration, inspection, and commercialization. This regulatory
                  framework fosters a secure and conducive environment for
                  innovation, investment, and the launch of new technologies in
                  the bioinput sector. The National Bioinputs Program, promotes
                  the adoption of bioinputs by supporting research, facilitating
                  investments, and providing training for professionals. This
                  program creates a favorable ecosystem for the development and
                  application of bioinput technologies. Additionally, the National
                  Bioinputs Observatory monitors market trends, production, and
                  consumption, promoting best practices in both public and private
                  sectors. These efforts reflect Brazil’s commitment to fostering
                  sustainable practices and encouraging the use of bioinputs to
                  enhance environmental sustainability.
                </li>
                <li>
                  <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                    ECONOMIC
                  </span>
                  - Brazil's economic environment, shaped by growth trends,
                  inflation, exchange rates, and market conditions, impacts the
                  introduction of a multi-epitope protein as a bioinput. GDP
                  growth is projected to slow to 2.2% in 2025 from 3.4% in 2024,
                  potentially limiting investment in new technologies despite
                  rising demand for sustainable solutions. Inflation, at 5.35% in
                  June 2025 and forecast to hit 5.4% in July, increases production
                  costs and reduces rural producers' purchasing power,
                  necessitating competitive pricing. A weaker real (5.52 BRL/USD)
                  raises costs for imported inputs, but local production mitigates
                  this risk. The bioinput market, valued at R$5.6 billion in
                  2022/2023, is supported by policies like the National Bioinput
                  Program and Law No. 15,070/2024, fostering growth and
                  innovation. Leveraging domestic production and affordability can
                  position the multi-epitope protein to meet Brazil’s demand for
                  sustainable agriculture.
                </li>
                <li>
                  <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                    SOCIAL
                  </span>
                  - The introduction of a multi-epitope protein for accurate
                  diagnosis of arboviruses, such as dengue, Zika, and chikungunya,
                  is shaped by Brazil’s social, cultural, and behavioral dynamics.
                  Rising awareness of arboviruses, fueled by public health
                  campaigns and community movements, drives demand for rapid,
                  accessible diagnostics, particularly in vulnerable populations.
                  Integration into the SUS aligns with trends toward sustainable,
                  equitable healthcare, enhancing adoption potential. However,
                  regional disparities, low health literacy, and cultural
                  resistance to technological innovations, especially in rural
                  areas, pose challenges. Culturally educational campaigns,
                  healthcare professional training, and partnerships with
                  community leaders are critical to overcoming barriers and
                  ensuring the success of this innovative diagnostic tool.
                </li>
                <li>
                  <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                    TECHNOLOGICAL INNOVATION
                  </span>
                  - Brazil’s dynamic biotech ecosystem, fueled by public-private
                  partnerships, robust regulatory frameworks like the National
                  Bioinputs Program (Decree 10.375/2020), and strategic
                  investments such as the R$180 million from the Ministry of
                  Health and Embrapii in 2025 and the R$60 million High-Impact
                  Health Projects initiative, creates an ideal environment for
                  launching innovative biotechnological products. Our project
                  could leverages this landscape, building on the R&D leadership
                  of institutions like Fiocruz, IBMP, and Embrapii, whose
                  collaborations, such as IBMP-Fiocruz’s diagnostic kits, drive
                  innovation. Through partnerships with Fiocruz and integration
                  with the SUS and Brasil-Biotec program, supported by MCTI, CNPq,
                  and FINEP, addresses technological bottlenecks to streamline
                  production and scalability.
                </li>
                <li>
                  <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                    ENVIRONMENTAL
                  </span>
                  - The environmental analysis assesses sustainability,
                  environmental legislation, climate change, and
                  socio-environmental responsibility in the process of launching a
                  product on the market. In this context, Law No. 15.070/2024
                  establishes guidelines for the sustainable production of
                  bioinputs, leading to a reduction in bureaucratic barriers for
                  the production and commercialization of environmentally
                  low-impact bioinputs. Programs that train small producers in
                  more sustainable production techniques, driven by the National
                  Bioinputs Observatory, generate green jobs. Greener production
                  processes with reduced environmental impacts have been well
                  received by private companies, encouraging more sustainable and
                  low-impact production practices. Furthermore, climate change has
                  led to an increase in arboviral infection cases, resulting in a
                  greater need for early and environmentally friendly diagnostic
                  methods. In addition to enabling faster and more effective
                  treatments, these efforts contribute to mitigating global
                  warming. Therefore, investments in initiatives such as “Eu
                  Reciclo”, which supports waste collectors and promotes
                  recycling, are essential for strengthening a green economy
                </li>
                <li>
                  <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                    LEGAL
                  </span>
                  - The legal aspect of the PESTEL analysis relates to laws,
                  standards, and sector-specific regulations, as well as consumer
                  rights, intellectual property, and other legal considerations.
                  For instance, Law No. 15.070/2024, enacted in December 2024,
                  expands the definition of bioinputs to include biotechnological
                  processes such as multiepitope proteins. It provides legal
                  security and simplifies market access. The Ministry of
                  Agriculture and Livestock (MAPA) is primarily responsible for
                  product registration, while ANVISA oversees the evaluation of
                  products that may pose risks to human health, and IBAMA handles
                  environmental assessments. The legislation also provides tax and
                  financial incentives for research and development, particularly
                  for small enterprises and cooperatives, fostering innovation.
                  Additionally, the law promotes interinstitutional integration
                  among federal, state, and municipal levels and strengthens legal
                  certainty for companies, reducing bureaucracy and increasing the
                  competitiveness of the bioinput sector in Brazil.
                </li>
              </ul>
              <img
                src="https://static.igem.wiki/teams/5813/entrepreneurship/imagem-refeita.webp"
                alt="3Ws"
                className="entrepreneurship_big_image_centro"
              />
            </div>
            <div className="image__tage">
              <h1
                className="spreading__container__text"
                id="Competitor_Analysis "
              >
                11. Competitor Analysis
              </h1>
              <img
                src="https://static.igem.wiki/teams/5813/entrepreneurship/table-4.svg"
                alt="3Ws"
                className="entrepreneurship_table"
              />
              <h1 className="subtitle" id="Value_Chain ">
                Competitor Matrix
              </h1>
              <img
                src="https://static.igem.wiki/teams/5813/entrepreneurship/artes-para-o-site-igem-2025-2.svg"
                alt="3Ws"
                className="entrepreneurship_table"
              />
            </div>
            <div className="image__tag">
              <h1 className="spreading__container__text" id="Risk_Matrix ">
                12. Risk Matrix
              </h1>
              <img
                src="https://static.igem.wiki/teams/5813/entrepreneurship/table-6.svg"
                alt="3Ws"
                className="entrepreneurship_table"
              />
            </div>
            <div className="image__tag">
              <h1
                className="spreading__container__text"
                id="Protection_Strategy "
              >
                13. Protection Strategy
              </h1>
              <h1 className="subtitle" id="What_is_Intellectual_Property ">
                What is Intellectual Property?
              </h1>
              <p className="subparagrath">
                Intellectual property refers to the set of legal mechanisms used
                to guarantee authorship, usage, commercialization, and
                exploitation rights over intellectual creations — including
                inventions, trademarks, artistic works, software, and
                technologies. In the case of innovative technologies such as
                DiagSyn and diagnostic kits, the main form of protection is
                industrial property, particularly through patents.
              </p>
              <p className="subparagrath">
                Through a patent, it is possible to ensure exclusive rights for
                use and commercial exploitation for a defined period (usually 20
                years), preventing competitors from using the invention without
                authorization. Moreover, it increases the market value of the
                technology and facilitates partnerships and licensing
                opportunities, which can generate revenue through royalties and
                upfront payments.
              </p>
              <h1 className="subtitle" id="What_is_Protection_Strategy ">
                What is our protection strategy?
              </h1>
              <p className="subparagrath">
                To protect the developed technology, the team designed strategies
                to secure the intellectual property of DiagSyn, both regarding its
                development and final product. InovaUFRJ is the innovation hub of
                the Federal University of Rio de Janeiro (UFRJ), responsible for
                promoting innovation across the university. It also safeguards the
                knowledge generated within UFRJ, enabling technology transfer,
                licensing, and partnerships with companies.
              </p>
              <p className="subparagrath">
                Two meetings were held with intellectual property specialists from
                InovaUFRJ, during which bureaucratic aspects were clarified and
                strategies were developed to protect the technology created within
                the university. From these discussions, six key stages were
                defined — from initial protection to patent filing:
              </p>
              <img
                src="https://static.igem.wiki/teams/5813/entrepreneurship/intelectual-estrategy.svg"
                alt="3Ws"
                className="entrepreneurship_table
                "
              />
              <p className="subparagrath">
                Since the full development of the project has not yet been
                completed, the patent draft will be based on the MVP obtained so
                far. Data generated from future tests and experiments may later be
                added to strengthen the patent application.
              </p>
            </div>
            <h1 className="spreading__container__text" id="Finances ">
              14. Finances
            </h1>
            <h1 className="subtitle" id="Valuation">
              Valuation
            </h1>
            <p className="subparagrath">
              The valuation of a product or technology is the process of
              assigning an economic or strategic value to an innovation,
              considering factors such as its market potential, stage of
              development, competitive advantages, production costs, and the
              impact it can generate. In other words, it is the estimation of
              how much a technology is worth so that it can be licensed,
              commercialized, negotiated, or attract investment.
            </p>
            <p className="subparagrath">
              Above all, we understand that valuing our technology is extremely
              important to:
            </p>
            <div>
              <ul className="subparagrath" style={{ color: "#1F7559" }}>
                <li>Define the price for licensing or commercialization</li>
                <li>Attract investors or partners</li>
                <li>Participate in funding programs and innovation calls</li>
                <li>Negotiate with private companies or public institutions</li>
                <li>Position our technology in comparison with competitors</li>
              </ul>
              <h1 className="subtitle" id="Valuation">
                Do I want to sell my project — how much should I charge?
              </h1>
              <h1 className="subtitle" id="Valuation">
                Do I have the opportunity to license the technology — what will
                be its value?
              </h1>
              <p className="subparagrath">
                The technology in question consists of an innovative bioinput
                developed in Brazil, designed for the serological diagnosis of
                arboviruses such as dengue, zika, and chikungunya. Based on
                multiepitope protein engineering, this bioinput presents
                significant competitive advantages compared to currently
                available solutions, both in the national and international
                markets.
              </p>
            </div>
            <img
              src="https://static.igem.wiki/teams/5813/entrepreneurship/table-7.svg"
              alt="3Ws"
              className="entrepreneurship_table
              "
            />
            <p className="subparagrath">
              Currently classified as TRL 4, the technology has already been
              validated in the laboratory and is now undergoing optimization to
              enhance its efficiency and scalability. It stands out for its high
              diagnostic specificity among DENV, ZIKV, and CHIKV, which
              significantly contributes to reducing false positives and
              improving clinical accuracy. Unlike commercial tests that use
              isolated proteins (such as NS1, E, or prM), this biological input
              presents a lower risk of cross-reactivity, a key factor in endemic
              regions where different arboviruses co-circulate.
            </p>
            <p className="subparagrath">
              In addition, the production of the input is based on microorganism
              cultivation in bioreactors, enabling large-scale manufacturing
              with low cost and simplified logistics. The estimated production
              cost for 96 reactions is R$ 120.39, while the estimated selling
              price is R$ 480.80, representing up to 50% cost savings compared
              to similar imported products.
            </p>
            <p className="subparagrath">
              The technology is highly versatile and can be applied in various
              diagnostic formats, such as ELISA tests, rapid tests (LFI), and,
              in the future, as an input for vaccine formulations. This
              flexibility expands its range of applications in both central
              laboratories and field settings with limited infrastructure, such
              as endemic areas of the Brazilian Legal Amazon.
            </p>
            <p className="subparagrath">
              The global arbovirus diagnostics market is estimated at around US$
              1.1 billion by 2025, with serological tests accounting for 53% of
              this value (approximately US$ 530 million). Therefore, even with a
              conservative market share of 1 to 3%, the potential annual revenue
              could reach between R$ 26 and R$ 78 million, demonstrating a high
              return on investment potential.
            </p>
            <h1 className="subtitle" id="Valuation">
              Summary Financial Estimate
            </h1>
            <img
              src="https://static.igem.wiki/teams/5813/entrepreneurship/table-8.svg"
              alt="3Ws"
              className="entrepreneurship_table
              "
            />
            <h1 className="subtitle" id="Valuation">
              Suggested Commercialization Models
            </h1>
            <p className="subparagrath">
              Full Sale of the Technology: Suggested value: R$ 800,000 to R$ 2
              million (at TRL 4), with potential appreciation to R$ 5–10 million
              at more advanced TRL levels.
            </p>

            <p className="subparagrath"> Technology Licensing: </p>
            <ul className="subparagrath" style={{ color: "#1F7559" }}>
              <li>
                <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                  Upfront fee (exclusive license):
                </span>
                R$ 150,000 to R$ 300,000
              </li>
              <li>
                <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                  Royalties:
                </span>
                5% to 10% on gross revenue
              </li>
              <li>
                <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                  Upfront fee (non-exclusive license):
                </span>
                R$ 50,000 to R$ 100,000
              </li>
              <li>
                <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                  Royalties:
                </span>
                3% to 6% on gross revenue
              </li>
              <li>
                <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                  Royalties:
                </span>
                3% to 6% on gross revenue
              </li>
              <li>
                <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                  Milestone payments:
                </span>
                additional amounts for stages such as regulatory approval,
                large-scale production, or international expansion.
              </li>
            </ul>
            <p className="subparagrath">
              The technology presents high market potential, based on a global
              sector estimated at R$ 2.6 billion per year solely for arbovirus
              serological tests. Considering a conservative market share of 1%
              to 3%, the potential annual revenue ranges from R$ 26 to 78
              million. Its valuation is strengthened by technical advantages
              (such as higher specificity and lower cross-reactivity), high
              profit margins (kits costing R$ 120 and sold for R$ 480), domestic
              production, scalability, and social impact aligned with the SDGs
              (Sustainable Development Goals). However, as it is still at TRL 4
              and with the patent filing in progress, there are regulatory and
              technical risks that reduce its current valuation. The estimated
              value for full sale of the technology ranges between R$ 800,000
              and R$ 2 million, potentially reaching up to R$ 10 million with
              greater maturity (TRL 6–7). Alternatively, under a licensing
              model, suggested terms include upfront payments between R$ 50,000
              and R$ 300,000, royalties of 3% to 10%, and milestone payments
              tied to regulatory achievements. For example, in a scenario of R$
              5 million in annual revenue, a 6% royalty would yield R$ 300,000
              per year to the technology holder.
            </p>
            <h1 className="subtitle" id="Valuation">
              Strategic Summary
            </h1>
            <p className="subparagrath">
              This nationally developed bioinput for serological diagnosis of
              arboviruses is positioned as a high-specificity, cost-competitive
              technology with significant social impact. With advantages in
              scalability and applicability—and in the context of a growing
              global market in need of more affordable solutions—the technology
              demonstrates strong strategic valuation potential, likely to
              attract interest from public laboratories, diagnostic companies,
              and healthcare institutions.{" "}
            </p>
            <p className="subparagrath">
              We understand that these are estimates based on our market entry
              strategy and not actual values. However, as they represent
              potential scenarios, it is advisable to complete and advance the
              patent filing process before entering real negotiations, as well
              as to consider forming a spin-off or startup to explore the
              product in partnership with others. To that end, we have developed
              an intellectual property protection strategy that begins with
              seeking support from the NIT (Technology Innovation Center) and
              technology transfer specialists to facilitate negotiations.
            </p>
            <h1 className="spreading__container__text" id="Marketing_Strategy ">
              15. Marketing Strategy
            </h1>
            <h1 className="subtitle" id="Protection_Strategy ">
              {" "}
              Marketing Mix (4Ps)
            </h1>
            <p className="subparagrath">
              The Marketing Mix – the 4Ps is one of the main concepts of
              strategic marketing. It represents the four fundamental pillars
              for positioning, promoting, and selling a product or service in
              the market. Created by Jerome McCarthy in the 1960s, the model
              helps structure actions that increase the perceived value for
              consumers and maximize the chances of market success.
            </p>
            <ul className="subparagrath" style={{ color: "#1F7559" }}>
              <li>
                <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                  Product:
                </span>
                features, benefits, packaging, differentiating factors.
              </li>
              <li>
                <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                  Price:
                </span>
                pricing strategies (penetration, perceived value, etc.).
              </li>
              <li>
                <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                  Place (Distribution):
                </span>
                where and how the product will be marketed (online, pharmacies,
                distributors, hospitals,etc.).
              </li>
              <li>
                <span style={{ color: "#EBAC45", fontWeight: "bold" }}>
                  Promotion:
                </span>
                how the target audience will be reached (campaigns, content,
                scientific advisory, social media, trade fairs, free samples,
                etc.).
              </li>
            </ul>
            <img
              src="https://static.igem.wiki/teams/5813/entrepreneurship/table-9.svg"
              alt="3Ws"
              className="entrepreneurship_table
              "
            />
            <h1 className="subtitle" id="Protection_Strategy ">
              {" "}
              Launch Strategy
            </h1>
            <img
              src="https://static.igem.wiki/teams/5813/entrepreneurship/table-10.svg"
              alt="3Ws"
              className="entrepreneurship_table
              "
            />
            <h1 className="subtitle" id="Protection_Strategy ">
              {" "}
              Market Consolidation
            </h1>
            <img
              src="https://static.igem.wiki/teams/5813/entrepreneurship/table-11.svg"
              alt="3Ws"
              className="entrepreneurship_table
              "
            />
            <h1
              className="spreading__container__text"
              id="Legal_and_Regulatory_Aspects "
            >
              16. Legal and Regulatory Aspects of DiagSyn
            </h1>
            <p className="subparagrath">
              The legal framework for DiagSyn depends directly on how the
              technology will be marketed and applied — either as an isolated
              multiepitope protein or incorporated into an in vitro diagnostic
              kit.
            </p>
            <p className="subparagrath">
              In the case of the isolated multiepitope protein, although there
              is no specific regulation governing the production and
              commercialization of recombinant proteins, it is recommended to
              comply with RDC 687/22, which addresses Good Manufacturing
              Practices (GMP) for medical devices. This is because, when used by
              companies in the development of diagnostic devices, the protein
              becomes an essential component of a regulated product, requiring
              that the company responsible for the diagnostic kit register the
              device with ANVISA.
            </p>
            <p className="subparagrath">
              When incorporated into a diagnostic kit, however, the technology
              falls fully under RDC 830/23 and RDC 687/22, which establish
              requirements for in vitro diagnostic medical devices (IVDs). Given
              its application in detecting arboviruses such as dengue, zika, and
              chikungunya — notifiable diseases associated with severe
              complications, including death and embryonic impacts such as
              microcephaly — the product is classified as a Class III Risk
              Device.
            </p>
            <p className="subparagrath">
              At this level, the regulatory process requires complete
              registration with ANVISA, including the submission of
              comprehensive technical documentation, such as:
            </p>
            <ul className="subparagrath" style={{ color: "#1F7559" }}>
              <li>
                Detailed technical dossier (product description, methodological
                principle, target population, intended use environment,
                composition, and commercial presentation).
              </li>
              <li>
                Performance studies (sensitivity, specificity, accuracy, storage
                and transport stability, and shelf-life evaluation based on at
                least three production lots).
              </li>
              <li>
                Risk management report (identification, analysis, and mitigation
                measures).
              </li>
              <li>
                Labeling and instructions for use, including product images or
                diagrams.
              </li>
              <li>
                Clinical evidence report, demonstrating diagnostic applicability
                and effectiveness.
              </li>
              <li>
                Certificate of Good Manufacturing Practices (GMP) issued by
                ANVISA or proof of application for certification.
              </li>
            </ul>
            <p className="subparagrath">
              Additionally, the manufacturer must be registered as a legal
              entity in Brazil (CNPJ) and comply with mandatory administrative
              procedures, such as payment of the Health Surveillance Fee (TFVS),
              submission of electronic petitions, and, when applicable,
              participation in evaluations conducted by the National Public
              Health Laboratory Network (Rede Nacional de Laboratórios de Saúde
              Pública). Thus, the regulatory strategy for DiagSyn must consider
              two fronts: (i) ensuring legal compliance for the production and
              supply of the protein as a bioinput, and (ii) meeting the specific
              requirements for the registration and commercialization of
              diagnostic kits, according to the risk classification assigned by
              ANVISA. Strict adherence to these regulations is essential to
              enable the product’s market entry and to ensure its scientific,
              clinical, and regulatory credibility.
            </p>
            <h1 className="spreading__container__text" id="Next_Steps ">
              17. Next Steps
            </h1>
            <p className="subparagrath">
              The Gantt chart presents the organization of the project into four
              main phases over 18 months, detailing the key activities and
              expected milestones at each stage. Initially, the prototype
              optimization phase (M0–6) focuses on the expression and
              purification of the multi-epitope protein, batch standardization,
              and integration with the portable device, culminating in
              bench-level proof of concept validation. Next, the technical
              validation phase (M6–12) involves testing with clinical samples,
              comparison with commercial kits, and preparation of an analytical
              report, setting the stage for the technical dossier submission to
              ANVISA and partners. The pilot production and scale-up phase
              (M12–15) covers production in a bioreactor, quality control, and
              batch testing, ensuring readiness for Good Manufacturing Practices
              (GMP) and economic feasibility. Finally, the registration and
              partnerships phase (M15–18) includes regulatory submission, pilots
              in laboratories, and strategic agreements, aiming to complete the
              registration process and consolidate the first commercial
              partnerships.
            </p>
            <img
              src="https://static.igem.wiki/teams/5813/entrepreneurship/fig-5.svg"
              alt="3Ws"
              className="entrepreneurship_table
              "
            />
            <h1 className="spreading__container__text" id="Long-term_impact">
              18. Long-term impact
            </h1>
            <p className="subparagrath">
              Our project, Diagsyn, aims to develop an accessible and specific
              diagnostic platform for arboviruses such as dengue, Zika, and
              chikungunya. Beyond its immediate application, Diagsyn generates
              long-term social and scientific impact by aligning with several
              United Nations Sustainable Development Goals (SDGs):
            </p>
          </div>

          <div className="grid_container">
            <div className="container_model">
                <img src="https://static.igem.wiki/teams/5813/entrepreneurship/3.webp" alt="" className="image_grid"/>
            </div>
            <aside>
              <h1 className="subtittle">
                SDG 3 - Good Health and Well-Being
              </h1>
              <p className="subparagrath">
                Diagsyn contributes to improving public health by enabling early and accurate detection of arboviral infections. Early diagnosis is crucial to prevent complications, reduce hospitalizations, and allow appropriate clinical management. It also enhances surveillance efforts, helping to prevent large-scale outbreaks.
              </p>
            </aside>
            
            <div className="container_model">
                <img src="https://static.igem.wiki/teams/5813/entrepreneurship/4.webp" alt="" className="image_grid"/>
            </div>
            <aside>
              <h1 className="subtittle">
                SDG 4 - Quality Education
              </h1>
              <p className="subparagrath">
                    Through Human Practices, we developed outreach strategies to communicate science and public health topics to schools and communities. This fosters scientific literacy, promotes health awareness, and encourages young people to pursue careers in science and biotechnology.
              </p>
            </aside>
            <div className="container_model">
                <img src="https://static.igem.wiki/teams/5813/entrepreneurship/9.webp" alt="" className="image_grid"/>
            </div>
            <aside>
              <h1 className="subtittle">
                SDG 9 - Industry, Innovation and Infrastructure
              </h1>
              <p className="subparagrath">
                Our project harnesses synthetic biology to create an innovative, low-cost, and scalable diagnostic tool. By proposing a new biotechnological approach to viral detection, Diagsyn supports scientific advancement, local innovation, and sustainable infrastructure for diagnostics in low-resource settings.
              </p>
            </aside>
            <div className="container_model">
                <img src="https://static.igem.wiki/teams/5813/entrepreneurship/10.webp" alt="" className="image_grid"/>
            </div>
            <aside>
              <h1 className="subtittle">
                SDG 10 - Reduced Inequalities
              </h1>
              <p className="subparagrath">
                By focusing on affordability and simplicity, Diagsyn addresses diagnostic disparities in underserved areas. Our platform has the potential to reduce inequities in access to healthcare technologies, especially in rural and low-income communities.
              </p>
            </aside>
            <div className="container_model">
                <img src="https://static.igem.wiki/teams/5813/entrepreneurship/17.webp" alt="" className="image_grid"/>
            </div>
            <aside>
              <h1 className="subtittle">
                SDG 17 - Partnerships for the Goals
              </h1>
              <p className="subparagrath">
                     Our team is built upon collaboration among students, universities, research institutes, and the broader iGEM community. We actively engage with external partners to enhance our impact and contribute to a global network of scientific cooperation.
              </p>
            </aside>
          </div>
        </article>
        <aside className="sidebar">
          <ul>
            <li>
              <a href="#Our_mission" className="sumario">
                Our mission
              </a>
            </li>
            <li>
              <a href="Unmet_needs" className="sumario">
                1. Unmet needs
              </a>
            </li>
            <li>
              <a href="#Empathy_Map" className="sumario">
                2. Empathy Map
              </a>
            </li>
            <li>
              <a href="#Market_Analysis" className="sumario">
                3. Market Analysis
              </a>
            </li>
            <li>
              <a href="#Market_Entry_Strategy" className="sumario">
                4. Market Entry Strategy
              </a>
            </li>
            <li>
              <a href="#Technology_Description" className="sumario">
                5. Technology Description
              </a>
            </li>
            <li>
              <a href="#SWOT_Analysis" className="sumario">
                6. SWOT Analysis
              </a>
            </li>
            <li>
              <a href="#Canvas_value_proposition" className="sumario">
                7. Canvas Value Proposition
              </a>
            </li>
            <li>
              <a href="#Value_Chain" className="sumario">
                8. Value Chain
              </a>
            </li>
            <li>
              <a href="#Poterntial_Clients" className="sumario">
                9. Potential Clients
              </a>
            </li>
            <li>
              <a href="#PESTEL_Analysis" className="sumario">
                10. PESTEL Analysis
              </a>
            </li>
            <li>
              <a href="#Competitor_Analysis" className="sumario">
                11. Competitor Analysis
              </a>
            </li>
            <li>
              <a href="#Risk_Matrix" className="sumario">
                12. Risk Matrix
              </a>
            </li>
            <li>
              <a href="#Protection_Strategy" className="sumario">
                13. Protection Strategy
              </a>
            </li>
            <li>
              <a href="#Finances" className="sumario">
                14. Finances
              </a>
            </li>
            <li>
              <a href="#Marketing_Strategy" className="sumario">
                15. Marketing Strategy
              </a>
            </li>
            <li>
              <a href="#Legal_and_Regulatory_Aspects" className="sumario">
                16. Legal and Regulatory Aspects
              </a>
            </li>
            <li>
              <a href="#Next_Steps" className="sumario">
                17. Next Steps
              </a>
            </li>
            <li>
              <a href="#Long-term_impact" className="sumario">
                18. Long-term impact
              </a>
            </li>
          </ul>
        </aside>
      </section>
      <div className="liners"></div>
    </>
  );
}
