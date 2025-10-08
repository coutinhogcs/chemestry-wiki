import { Accordion } from "../components_screens/accordion";

export function HumanPractices() {
  return (
    <>
      <header className="human__practices__header__container">
        <img
          src="https://static.igem.wiki/teams/5813/humanpratice/human-pratice.webp"
          alt="human practices banner"
          className="human__practices__banner"
        />
      </header>
      <section className="content__grid">
        <article className="content">
          <div className="image__tag">
            <h1 className="spreading__container__text" id="overview">
              Overview
            </h1>
            <p className="subparagrath">
              During the development of our project, from the ideation phase to
              benchwork, our team understood that Human Practices (HP) refers to
              the set of actions, reflections, and interactions that we must
              undertake to ensure that the technology is not developed in
              isolation, but rather integrated into society and the real world.
              This is essential because all scientific work, especially those
              focused on public health, must be conceived beyond the laboratory,
              taking into account social, ethical, environmental, safety, legal,
              and economic impacts. With this in mind, we established a set of
              guiding questions that allowed us to build a bridge between
              science and society, ensuring that the team designed something not
              only technically solid, but also responsible, useful, and accepted
              by people: the DiagSyn.
            </p>
          </div>

          <div className="practices__list">
            <ul>
              <li>Who will benefit from our technology?</li>
              <li>
                What ethical, legal, or cultural barriers might hinder its
                application?
              </li>
              <li>Is our project accessible to those who need it the most?</li>
              <li>How can we minimize environmental and biosafety risks?</li>
              <li>
                What do experts and the community think about our solution?
              </li>
            </ul>
          </div>
          <div>
            <p className="subparagrath">
              Here we were able to answer the questions above by meeting some
              clear objectives, such as stakeholder engagement, assessment of
              ethical, social, environmental, and biosafety impacts, direct
              integration of reflections into the technical design, community
              engagement, and alignment with the Sustainable Development Goals
              (SDGs) to address global health needs. We summarized the
              development methodology of our HP based on the image below:
            </p>
            <div className="image__tag">
              <img
                src="https://static.igem.wiki/teams/5813/humanpratice/figura-1.webp"
                alt="image 1"
                className="image_1"
              />
            </div>
          </div>

          <div className="image__tag">
            <h1 className="spreading__container__text" id="1">
              1. Stakeholder Mapping
            </h1>
            <p className="subparagrath">
              To answer these questions, we first defined who the project's
              stakeholders would be. Then, we conducted an initial brainstorming
              session to list all the people, groups, and/or institutions that
              could be affected by or have an interest in DiagSyn. This included
              everyone from end users (patients, physicians) to regulators
              (ANVISA), funders, industry, NGOs, and communities affected by
              arboviruses. We then classified the stakeholders into categories
              such as primary, secondary, and tertiary. Primary stakeholders are
              those directly affected by or who will use the product: patients,
              physicians, and laboratories. Secondary stakeholders are those who
              do not directly use the product but have influence, such as
              ANVISA, the Ministry of Health, medical associations,
              pharmaceutical companies, diagnostic companies, etc. Tertiary
              stakeholders are those who can either support or hinder the
              process, such as health NGOs, the media, the scientific community,
              and investors.
            </p>
            <Accordion title="Quadruple Helix Framework">
              <div className="step__container">
                <p className="subparagrath">
                  We explored the Quadruple Helix model to identify and
                  establish our stakeholders, as it is widely used in innovation
                  and biotechnology studies. This model enables the systematic
                  identification and organization of the different stakeholders
                  involved in the development of new technologies. It structures
                  the actors into four main spheres, facilitating analysis and
                  engagement with those who exert direct or indirect influence
                  on the processes of research, validation, and market
                  insertion.
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/humanpratice/figura-2.svg"
                    alt="image 2"
                    className="image__2"
                  />
                </div>
                <p className="subparagrath">
                  The first sphere refers to civil society. Here, we included
                  primary care physicians and nurses, who understand the real
                  challenges in diagnosing arboviruses, as well as patients in
                  endemic regions — that is, the communities directly impacted
                  by the proposed solution. They provided us with valuable
                  insights regarding tests, trust, and accessibility. The second
                  sphere corresponds to industry and companies, where we
                  included startups, laboratories, manufacturers, and potential
                  investors in the healthcare and diagnostics sector, who can
                  contribute to the production, funding, and scaling of the
                  technology. Their input was essential for understanding
                  market-related issues and establishing strategic partnerships.
                  The third sphere concerns government and regulators,
                  encompassing agencies responsible for public policies,
                  regulations, and legal approvals. These stakeholders were
                  crucial to understanding the legal requirements for approval
                  and the ethical and regulatory aspects needed to introduce
                  DiagSyn into the market. Finally, the fourth sphere includes
                  academia and research, where we considered universities,
                  research centers, and experts responsible for providing the
                  scientific-technical foundation and methodological validation.
                  Here, we engaged with researchers and laboratories within the
                  university who provided us with insights on scientific
                  validation, scalability, and new approaches for application.
                </p>
                <p className="subparagrath">
                  The use of the Quadruple Helix framework, therefore,
                  contributed to a more comprehensive and participatory
                  methodological approach, enabling us to map stakeholder groups
                  in a structured way. This will guide the collection of
                  information through interviews and ensure that the development
                  of DiagSyn remains aligned with the real demands of society,
                  regulatory requirements, and the project's goals of social and
                  scientific impact.
                </p>
              </div>
            </Accordion>
          </div>

          <div className="image__tag">
            <h1 className="spreading__container__text" id="2">
              2. Identifying and Understanding the Real Problem
            </h1>
            <p className="subparagrath">
              We established initial contact with the public through
              questionnaires, which served to understand general aspects of the
              problem and to outline possible paths to move forward with the
              development of the idea.
            </p>
            <Accordion title="Listening to Doctors and Nurses">
              <div className="step__container">
                <p className="subparagrath">
                  We decided to listen to healthcare professionals who had
                  already received patients presenting with one of the
                  arboviruses: dengue, Zika, or chikungunya. They reported that
                  they frequently attend patients with arbovirus symptoms, with
                  the most predominant being fever and muscle/joint pain,
                  followed by headache and nausea.
                </p>
                <p className="subparagrath">
                  All professionals reported that the symptomatic overlap among
                  different arboviruses represents one of the main challenges
                  faced in clinical practice. Another relevant point is
                  seasonality: all interviewed professionals associated a higher
                  incidence of cases with the summer, a period of greater vector
                  proliferation due to favorable climatic conditions such as
                  heavy rainfall and high temperatures.
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/humanpratice/figura-3.svg"
                    alt="image 3"
                    className="image__3"
                  />
                </div>
                <p className="subparagrath">
                  In the diagnostic process, about 66.7% of professionals
                  reported the primary use of serological tests, while 33.3%
                  said they prioritized RT-PCR (molecular testing). However,
                  according to most respondents, molecular testing is perceived
                  as more efficient and is considered the most reliable method
                  for confirming cases, although it is also the most expensive.
                  Even so, the limited availability of this test in the public
                  health system and in peripheral units restricts its use,
                  perpetuating the reliance on serological tests, which are
                  often inconclusive.
                </p>
                <p className="subparagrath">
                  The interviewees reported several factors that contribute to
                  misdiagnoses and reduce the accuracy of the tools currently in
                  use. The main challenges highlighted for diagnosis were:
                </p>
                <div className="accordion__list">
                  <ul>
                    <li>
                      Inconclusive test results, especially in serological
                      assays;
                    </li>
                    <li>Similar symptomatology among different arboviruses;</li>
                    <li>
                      Cross-reactions between viruses, such as dengue and Zika;
                    </li>
                    <li>Cases of coinfection;</li>
                    <li>Asymptomatic cases, which hinder early detection.</li>
                  </ul>
                </div>
                <p className="subparagrath">
                  A particularly concerning finding was the unanimous perception
                  among professionals that diagnostic errors occur in as many as
                  1 out of every 3 patients seen. This high rate demonstrates
                  the fragility of current diagnostic strategies and reinforces
                  the need to review the protocols currently employed.
                </p>
                <p className="subparagrath">
                  The respondents pointed out that inaccurate diagnosis
                  significantly affects the clinical progression of patients and
                  compromises their long-term quality of life. The main impacts
                  reported were:
                </p>
                <div className="accordion__list">
                  <ul>
                    <li>Delays in appropriate treatment;</li>
                    <li>
                      Clinical complications during the disease (greater risk of
                      worsening);
                    </li>
                    <li>Increased likelihood of sequelae.</li>
                  </ul>
                </div>
                <p className="subparagrath">
                  Overall, the analysis of healthcare professionals' perceptions
                  highlights that arbovirus diagnosis in Brazil faces major
                  challenges. The predominance of low-specificity serological
                  methods, the inherent difficulties of clinical overlap among
                  diseases, and the limited access to molecular techniques
                  result in a high rate of diagnostic errors. These factors
                  directly affect clinical management and expose patients to
                  additional risks, underscoring the urgency of innovative and
                  accessible strategies to improve arbovirus diagnosis in the
                  country.
                </p>
              </div>
            </Accordion>
            <Accordion title="Listening to Patients">
              <div className="step__container">
                <p className="subparagrath">
                  On the other hand, we also sought to hear from those directly
                  affected by the disease: the patients. The analysis of the
                  responses collected through the questionnaire highlights
                  several challenges faced by everyone in the context of
                  arboviruses in Brazil. Among the 15 participants, 66.7% had
                  already contracted dengue, Zika, or chikungunya, while 46.7%
                  reported knowing someone who had also been diagnosed with
                  these diseases, reinforcing their high prevalence in the
                  population. Most respondents believe that the incidence is
                  higher in urban areas, which aligns with outbreak scenarios
                  linked to population density and environmental conditions that
                  favor the proliferation of Aedes aegypti
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/humanpratice/figura-4.svg"
                    alt="image 4"
                    className="image_4"
                  />
                </div>
                <div className="image__tag">
                  <p className="subparagrath">
                    Regarding diagnosis, 53.3% of respondents reported having
                    faced difficulties, such as uncertainty in diagnosis or lack
                    of precise options, and 66.7% had already experienced or
                    witnessed complications resulting from false diagnoses. This
                    fragility is compounded by the fact that only 20% stated they
                    knew how to differentiate the symptoms of dengue, Zika, and
                    chikungunya, as also reported by healthcare professionals.
                  </p>
                  <img
                    src="https://static.igem.wiki/teams/5813/humanpratice/figura-5.svg"
                    alt="image 5"
                    className="grafico_imagem_5"
                  />
                </div>
                <p className="subparagrath">
                  Another relevant point is access to treatment: 33.3% stated
                  that they waited 1 to 3 days to seek medical care after the
                  onset of symptoms, while another 33.3% only sought help in
                  severe situations. This delay may be related to difficulties
                  in accessing healthcare services. In addition, 80% of
                  respondents reported persistent sequelae, such as joint
                  arthritis and neurological alterations, highlighting the
                  long-term impact of arboviral diseases on public health.
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/humanpratice/figura-6.svg"
                    alt="image 6"
                    className="image_6"
                  />
                </div>
                <p className="subparagrath">
                  When asked about prevention, 66.7% highlighted the importance
                  of using repellents, and 20% emphasized collective measures
                  such as cleaning areas prone to the proliferation of
                  transmitting mosquitoes. This demonstrates a perception that
                  responsibility is shared between individuals and public
                  authorities, but still limited given the complexity of vector
                  control.
                </p>
                <p className="subparagrath">
                  Finally, unanimity was clear regarding the need for
                  technological advances: 100% of participants considered it
                  very important to develop national diagnostic tests that are
                  more efficient, accessible, lower-cost, and capable of being
                  applied on a large scale, especially in regions with low
                  healthcare infrastructure.
                </p>
              </div>
            </Accordion>
            <Accordion title="Report of Experiences">
              <div className="step__container">
                <h1 className="spreading__container__text">
                  Challenges and Reflections on the Diagnosis of Arboviruses
                </h1>
                <p className="subparagrath">
                  After collecting the data, we invited some interviewees for an
                  informal conversation about their experience with the disease,
                  particularly in the context of diagnosis. The purpose of this
                  initiative was to provide space for these individuals to share
                  the problems they faced, the possible changes that could be
                  made, and to disseminate knowledge on the subject.
                </p>
                <h1 className="spreading__container__text">
                  Experience of patient with Zika
                </h1>
                <div className="practices__banner">
                  <img
                    src="https://static.igem.wiki/teams/5813/humanpratice/image-7.webp"
                    alt="image 7"
                    className="image_7"
                  />
                  <p className="description_text">
                    The Interviewee's Account: Rhana Medeiros Leonissa, 22 years
                    old, dance teacher and Physical Education student, shared
                    her experience of contracting Zika during adolescence, at
                    the age of 13.
                  </p>
                  <p className="text_suport">
                    Her first symptoms were intense fatigue and skin rashes,
                    followed the next day by a mild headache. Despite these
                    signs, Rhana did not seek immediate medical care.
                    Interestingly, she did not undergo any confirmatory test.
                    The diagnosis was assumed as common knowledge, based on the
                    history of the region, which had reported many Zika cases at
                    the same time. This aspect illustrates a recurring reality
                    in Brazil: the underreporting of Zika cases.
                  </p>
                  <p className="text_suport">
                    During the process, Rhana even considered the possibility
                    that she might be dealing with an allergy, reinforcing the
                    difficulty patients face in distinguishing between arbovirus
                    symptoms and those of other conditions. Nevertheless, she
                    did not experience chronic symptoms or later complications,
                    and her recovery was quick. From a social perspective, the
                    rashes on her skin caused fear among people around her, who
                    were afraid of contagion, reflecting the lack of information
                    regarding a disease transmitted by mosquito vectors rather
                    than through the air. Rhana also reported that her prior
                    knowledge about Zika was very limited, as she had learned
                    mostly about dengue in schools and news reports, which
                    underscores the need for health education and broader
                    awareness campaigns.
                  </p>
                  <p className="text_suport">
                    In her view, the most important aspect of a diagnostic test
                    is speed and less invasive methods. This point highlights
                    the importance of technologies that combine practicality and
                    agility, especially since delayed diagnosis can compromise
                    the choice of appropriate treatment.
                  </p>
                  <p className="text_suport">
                    This individual experience, although seemingly simple,
                    reflects structural challenges in addressing arboviruses in
                    Brazil: lack of access to confirmatory tests, frequent
                    diagnostic confusion, social impacts of illness, and gaps in
                    information. At the same time, it shows that the population
                    values quick, accessible, and educational solutions, which
                    serve as a foundation for the development of new diagnostic
                    bio-inputs and more effective public policies.
                  </p>
                </div>
                <div className="practices__banner">
                  <img
                    src="https://static.igem.wiki/teams/5813/humanpratice/figura-8.svg"
                    alt="image 7"
                    className="image_7"
                  />
                  <p className="description_text">
                    The patient Luciane Medeiros, 47 years old, a special education teacher, contracted Zika at the age of 38, and her experience reveals important challenges that are still present in the diagnosis of arboviruses in Brazil.
                  </p>
                  <p className="text_suport">
                    Her first symptoms were red rashes on her body accompanied by itching, which quickly progressed to severe joint pain that compromised hand mobility and made walking difficult.
                    When seeking medical care at the onset of symptoms, Luciane encountered unpreparedness among healthcare professionals, reflecting the limited familiarity with the disease at that time. She was initially diagnosed with a possible food poisoning case and, during a second consultation, received a presumptive diagnosis of dengue—illustrating the recurring difficulty faced by the healthcare system in distinguishing between arboviruses. She received a positive result for Zika only after undergoing a serological test.

                  </p>
                  <p className="text_suport">
                    Even after the acute phase, Luciane reported chronic symptoms, such as intense joint pain and numbness in her hands—a manifestation that reinforces the need for long-term follow-up in Zika cases and demonstrates how arboviruses can leave persistent sequelae.
                  </p>
                  <p className="text_suport">
                    Regarding her perception of diagnostic testing, the patient emphasized that speed is the most important factor, as it enables early initiation of appropriate treatment. This perspective aligns with the current reality of the Brazilian healthcare system, where delays in laboratory confirmation can compromise both medical management and epidemiological surveillance.
                  </p>
                  <p className="text_suport">
                    As the disease progressed, the social impact was significant: Luciane required three days off work but returned with mobility limitations, facing difficulties in her daily routine. This account highlights how late or inaccurate diagnosis can affect not only patients’ health but also their professional and family lives.
                  </p>
                  <p className="text_suport">
                    In her final message to researchers, Luciane stressed the relevance of science and innovation in addressing arboviruses: “You are essential to our existence. Keep seeking new ways to help our lives—thank you!”
                  </p>
                </div>
              </div>
              <div className="step__container">
                <h1 className="spreading__container__text">
                  Experience of patient with Dengue
                </h1>
                <div className="practices__banner">
                  <img
                    src="https://static.igem.wiki/teams/5813/humanpratice/figura-9.svg"
                    alt="image 7"
                    className="figura_10"
                  />
                  <p className="description_text">
                    The case of Danilo Ventilari, 23 years old, a marketing
                    student who contracted dengue this year, highlights the
                    challenges of arbovirus diagnosis in Brazil.
                  </p>
                  <p className="text_suport">
                    His initial symptoms—pain behind the eyes, headache,
                    fatigue, and body aches—were common but nonspecific, making
                    it difficult to distinguish between dengue, Zika,
                    chikungunya, and even colds. Believing it to be an allergic
                    reaction or a cold, Danilo waited two days before seeking
                    care. At the health center, he underwent a COVID-19 test and
                    a blood test, but confirmation of dengue took seven days,
                    exposing issues of access, cost, and delays in results that
                    compromise patient safety.
                  </p>
                  <p className="text_suport">
                    Treatment included dipyrone, intravenous hydration, and
                    bromopride, yet fatigue persisted for a week, showing that
                    the effects of the disease can extend beyond the acute
                    phase. For Danilo, speed in diagnosis is the key factor,
                    both to guide treatment and to reduce anxiety. He also
                    emphasized the importance of a national test—more accessible
                    and better suited to local realities.
                  </p>
                  <p className="text_suport">
                    In his final message to researchers, he stressed the need to
                    advance towards faster and more effective diagnostic
                    solutions: “Keep working to change this reality for the
                    better.” His account underscores not only the individual
                    experience but also the urgent social demand for diagnostic
                    innovation, which is essential to address recurring
                    epidemics in Brazil.
                  </p>
                </div>
              </div>
              <div className="step__container">
                <h1 className="spreading__container__text">
                  Experience of patient with Chikungunya
                </h1>
                <div className="practices__banner">
                  <img
                    src="https://static.igem.wiki/teams/5813/humanpratice/figura-10.svg"
                    alt="image 7"
                    className="image_7"
                  />
                  <p className="description_text">
                    {" "}
                    Her first chikungunya symptoms—swollen knee, high fever, and
                    body aches—led her to seek medical care right away. However,
                    despite the clear severity of her condition, the first
                    doctor did not request laboratory tests; only during a
                    second consultation was a serological test ordered, which
                    confirmed the infection.
                  </p>
                  <p className="text_suport">
                    One of the most striking aspects of her experience was the
                    sequelae, such as ankle swelling and persistent knee pain,
                    which required corticosteroid treatment for two years. These
                    aftereffects directly impacted her professional and personal
                    life, making it difficult to teach, stand for long periods,
                    and climb stairs, as well as hindering her weight loss
                    treatment. This underscores that arboviruses are not merely
                    transient problems but can have lasting impacts on quality
                    of life.
                  </p>
                  <p className="text_suport">
                    When evaluating available tests, Rosane emphasized the
                    importance of accessibility, speed, accuracy, and
                    affordability—a combination rarely achieved by current
                    technologies. Asked about her willingness to adopt new
                    technologies, she stated she would use a national, low-cost,
                    and more precise test, recognizing the importance of locally
                    developed solutions to meet the needs of Brazil's healthcare
                    system.
                  </p>
                  <p className="text_suport">
                    In her final message to researchers, she reinforced the
                    relevance of scientific work: “You must continue
                    researching, seeking new knowledge for the good of society,
                    to positively impact daily life.”
                  </p>
                </div>
              </div>
            </Accordion>
            <Accordion title="Conclusions from the Questionnaires and Interviews">
              <div className="step__container">
                <p className="subparagrath">
                  During the interviews conducted with patients, a common set of
                  symptoms was identified, including loss of appetite and body
                  pain, which significantly affect recovery and overall
                  well-being. In response to these findings, our team developed
                  a practical and accessible recipe book that highlights healthy
                  foods and ingredients known to support symptom relief and
                  improve nutritional intake during arbovirus infections. This
                  initiative goes beyond diagnostics, addressing patient's daily
                  needs and promoting a holistic view of healthcare. By
                  providing science-based yet easy-to-follow recipes, we aim to
                  empower communities with knowledge and practical tools that
                  contribute to health, prevention, and quality of life. This
                  approach not only reflects the direct input of patients but
                  also strengthens the connection between our project and
                  society, aligning with the principles of accessibility, social
                  responsibility, and sustainable development.
                </p>
                <div className="button_container_education">
                  <a
                    href="https://static.igem.wiki/teams/5813/educacional/recipe-book-igem-2025-3-compressed.pdf"
                    target="_blank"
                    className="center_ancor"
                  >
                    <img
                      src="https://static.igem.wiki/teams/5813/educacional/livro-receitas-modelo.svg"
                      alt="handbook"
                      className="button__image_book"
                    />
                  </a>
                </div>
              </div>
            </Accordion>
          </div>
          <div className="image__tag">
            <h1 className="spreading__container__text" id="3">
              3. Integrated Human Practices
            </h1>
            <p className="subparagrath">
              Based on all the conversations held with healthcare professionals
              and patients who have experienced arboviruses, several key points
              emerged that prompted reflection:
            </p>
            <div className="accordion__list">
              <ul>
                <li>
                  Difficulty accessing tests:{" "}
                  <strong style={{ color: "var(--third-color)" }}>
                    financial cost, delays in sample collection, and limited
                    availability of exams. There is clear appreciation for a
                    national, accessible, and accurate test designed to meet
                    local realities, with a focus on communities.
                  </strong>
                </li>
                <li>
                  Delays in confirmation:{" "}
                  <strong style={{ color: "var(--third-color)" }}>
                    confirmatory results took three to seven days, hindering
                    both clinical management and patient safety. Patients see
                    speed in diagnosis as the central factor for improving their
                    experience, reducing anxiety, and guiding treatment. The
                    accounts reinforce that faster diagnostic technologies not
                    only help individuals but also strengthen epidemiological
                    surveillance.
                  </strong>
                </li>
                <li>
                  Current methodologies are unsatisfactory:{" "}
                  <strong style={{ color: "var(--third-color)" }}>
                    there is a clear social demand for diagnostic innovation
                    capable of reducing inequalities and changing the reality of
                    public health in the face of arboviruses.
                  </strong>
                </li>
                <li>
                  Social and personal impacts:{" "}
                  <strong style={{ color: "var(--third-color)" }}>
                    persistent fatigue after the acute phase, delayed return to
                    work, and ongoing misinformation in the community regarding
                    modes of transmission and management.
                  </strong>
                </li>
              </ul>
            </div>
            <h2 className="subtitle">How did we change the project?</h2>
            <p className="subparagrath">
              Based on this feedback, we reinforced the need for DiagSyn to
              prioritize speed, efficiency, and accessibility in diagnostics,
              ensuring that results can be obtained reliably within a few hours,
              directly at primary healthcare units or through community
              campaigns. Moreover, patient input strengthened our commitment to
              maintaining the national and community-based character of the
              technology, investing in solutions that address Brazil's social
              realities rather than solely the high-cost market. Finally, the
              reported impact on work and daily life inspired us to view DiagSyn
              not only as a clinical diagnostic tool but also as an instrument
              of epidemiological surveillance, capable of contributing to rapid
              response in epidemic scenarios.
            </p>
            <img
              src="https://static.igem.wiki/teams/5813/humanpratice/group-22.webp"
              alt="design"
              className="image_design"
            />
            <h2 className="subtitle">Going further…</h2>
            <p className="subparagrath">
              One interesting aspect we observed in all the conversations held
              with stakeholders was that, little by little, we were adapting the
              project according to the real needs of the public. This gradually
              created an internal design loop effect, in which our team went
              through three important process stages:
            </p>
            <div className="accordion__list">
              <ol className="subparagrath">
                <li className="subparagrath">What did we hear?</li>
                <li>How did we reflect?</li>
                <li>How did we change the project?</li>
              </ol>
              <p className="subparagrath">
                This illustrates how Human Practices influenced the team's
                technical decisions, being an activity of great importance and
                relevance for the project's development
              </p>
              <p className="subparagrath">
                We defined the conversations into four pillars that highlighted
                the product's values, needs, and characteristics: Idea
                Validation, Application, Market Opportunities, and Innovation
                and Intellectual Property
              </p>
            </div>
            <Accordion title="IDEA VALIDATION">
              <div className="step__container">
                <div className="practices__banner">
                  <img
                    src="https://static.igem.wiki/teams/5813/shanapicture/shana-pic.avif"
                    alt="image 12"
                    className="image_12"
                  />
                  <p className="description_text_suport">
                    Who was interviewed?
                  </p>
                  <p>Shana Barroso</p>
                  <p className="text_suport">
                    Expert in molecular diagnosis of medical viruses and
                    clinical research, specializing in the detection of
                    influenza viruses and arboviruses using techniques such as
                    RT-PCR and RT-qPCR. Experienced in virus isolation,
                    characterization, serological assay development, and small
                    animal model experimentation, focusing on respiratory and
                    arboviral infections. Worked for 8 years at Hospital Naval
                    Marcílio Dias and participated in missions from Manaus to
                    Acre, Brazil.
                  </p>
                  <p className="description_text_suport">
                    Who was interviewed?
                  </p>
                  <ol className="text-list">
                    <li>Delays in diagnosis:</li>
                    <p>
                      <ol type="a" >
                        <li>
                          In small towns, such as Porto Walter, sample
                          collection for arboviruses takes place only once a
                          week.
                        </li>
                        <li>
                          Results may take up to 20 days to be returned, making
                          them clinically unusable.
                        </li>
                        <li>
                          Riverside patients often travel between 6 hours and 2
                          days to reach a diagnostic center.
                        </li>
                      </ol>
                    </p>
                    <li>Limited infrastructure:</li>
                    <p>
                      <ol type="a">
                        <li>
                          Mobile units have only basic equipment (centrifuges,
                          pipettes) and lack spectrophotometers.
                        </li>
                        <li>
                          This makes it unfeasible to apply techniques such as
                          ELISA directly in the field.
                        </li>
                      </ol>
                    </p>
                    <li>Restricted use of rapid tests:</li>
                    <p>
                      <ol type="a">
                        <li>
                          During outbreaks, only rapid tests for dengue are
                          usually employed.
                        </li>
                        <li>
                          This leads to diagnostic errors and underreporting of
                          Zika and chikungunya.
                        </li>
                      </ol>
                    </p>
                    <li>Ideal device profile:</li>
                    <p>
                      <ol type="a">
                        <li>
                          It must be portable, fast, practical, and reliable,
                          suitable for high demand and the limited time
                          available during medical missions.
                        </li>
                        <li>
                          Although initial adherence by professionals may be
                          low, validation by health authorities and demonstrated
                          efficiency would increase acceptance.
                        </li>
                      </ol>
                    </p>
                    <li>Execution time:</li>
                    <p>
                      <ol type="a">
                        <li>
                          A test lasting around 40 minutes may not be feasible
                          for immediate clinical use during short consultations
                          but would have great value for epidemiological
                          surveillance.
                        </li>
                      </ol>
                    </p>
                    <li>Institutional receptiveness:</li>
                    <p>
                      <ol type="a">
                        <li>
                          Health departments, such as Acre's, have shown
                          openness to supporting research and testing, offering
                          logistics and support for projects that provide
                          concrete solutions.
                        </li>
                      </ol>
                    </p>
                  </ol>
                  <p className="description_text_suport">How did we reflect?</p>
                  <p className="text_suport">
                    With her background in arbovirus detection, experience using
                    techniques such as RT-PCR/RT-qPCR, and practical work in
                    hospitals and itinerant missions, Shana provided an
                    essential perspective on the challenges of diagnosing
                    arboviruses in remote areas. This interview was fundamental
                    in validating and refining our project proposal, DiagSyn, a
                    portable absorbance detection device for multiepitope
                    protein-based tests.
                  </p>
                  <p className="description_text_suport">
                    How did we change the project?
                  </p>
                  <p className="text_suport">
                    Based on Shana's insights, we made the following adjustments
                    and reflections:
                  </p>
                  <ul className="text-list">
                    <li>
                      <strong
                        style={{
                          color: "#1F7559",
                          fontFamily: "var(--first-family)",
                          fontWeight: "bold",
                        }}
                      >
                        Focus on portability:
                      </strong>{" "}
                      we reinforced the design so that the device would be
                      lightweight and durable, capable of being transported on
                      boats and mobile units without the need for a structured
                      laboratory.
                    </li>
                    <li>
                      <strong
                        style={{
                          color: "#1F7559",
                          fontFamily: "var(--first-family)",
                          fontWeight: "bold",
                        }}
                      >
                        Speed and simplicity:
                      </strong>{" "}
                      we prioritized a quick and intuitive usage protocol,
                      allowing physicians on medical missions to operate it
                      without advanced training.
                    </li>
                    <li>
                      <strong
                        style={{
                          color: "#1F7559",
                          fontFamily: "var(--first-family)",
                          fontWeight: "bold",
                        }}
                      >
                        Dual application:
                      </strong>{" "}
                      we adjusted the proposal to cover both rapid clinical use
                      when possible and, most importantly, applications in
                      epidemiological surveillance, generating useful data even
                      when consultation time is limited.
                    </li>
                    <li>
                      <strong
                        style={{
                          color: "#1F7559",
                          fontFamily: "var(--first-family)",
                          fontWeight: "bold",
                        }}
                      >
                        Institutional validation:{" "}
                      </strong>
                      we considered, as a future strategy, involving health
                      departments and NGOs from the outset, increasing the
                      device's acceptance and applicability.
                    </li>
                    <li>
                      <strong
                        style={{
                          color: "#1F7559",
                          fontFamily: "var(--first-family)",
                          fontWeight: "bold",
                        }}
                      >
                        Cost-effectiveness:{" "}
                      </strong>
                      we maintained the focus on low cost, since resource
                      scarcity in the regions served makes it unfeasible to rely
                      on expensive equipment and imported supplies
                    </li>
                  </ul>
                </div>
              </div>
            </Accordion>

            <Accordion title="APPLICATION">
              <div className="step__container">
                <div className="practices__banner">
                  <img
                    src="https://static.igem.wiki/teams/5813/humanpratice/image-13.webp"
                    alt="image 12"
                    className="image_13"
                  />
                  <p className="description_text_suport">
                    Who was interviewed?
                  </p>
                  <p>Adejanildo Pereira</p>
                  <p className="text_suport">
                    To improve our project, we had the opportunity to interview
                    Dr. Adejanildo Pereira, a researcher at UFRJ and CTO of the
                    startup Synth Biotech. With extensive experience in
                    industrial biotechnology and bioproduct development, he
                    creates solutions that integrate biotechnology, data
                    science, and artificial intelligence (AI). He currently
                    leads projects focused on developing rapid analytical
                    methodologies for assessing the ecotoxicity of effluents,
                    using enzymes, microorganisms, digital imaging, and AI
                    algorithms.
                  </p>
                  <p className="description_text_suport">What did we hear?</p>
                  <ol>
                    <li>During the interview, we identified that:</li>
                    <p>
                      <ul style={{ listStyleType: "disc" }}>
                        <li>
                          The use of smartphones for absorbance analysis
                          presents accuracy limitations. Although it is a
                          low-cost alternative, the literature shows that this
                          method tends to generate significant errors, which
                          would compromise diagnostic reliability.
                        </li>
                        <li>
                          Arduino emerges as a more viable and robust
                          alternative, allowing greater control over light
                          emission (via LEDs) and detection through sensors, in
                          addition to being simpler to program compared to the
                          complexity of smartphone-based computer vision
                          systems.
                        </li>
                        <li>
                          The Tinkercad tool can be used for the in silico
                          assembly of the device, facilitating the simulation
                          and validation of the electronic design before
                          physical construction.
                        </li>
                        <li>
                          The cost-benefit feasibility is favorable to Arduino,
                          since the hardware is low-cost, accessible in Brazil,
                          and allows customization for different project needs.
                        </li>
                      </ul>
                    </p>
                  </ol>
                  <p className="description_text_suport">How did we reflect?</p>
                  <p className="text_suport">
                    Dr. Adejanildo's experience in industrial biotechnology,
                    rapid analytical methodologies, and the integration of
                    biology with artificial intelligence brought a practical and
                    applied perspective to our challenge: making the device more
                    accessible, reliable, and simple to use. The conversation
                    focused on technological alternatives for building the
                    device, especially on the comparison between using Arduino
                    and smartphone-based software for reading sample absorbance.
                  </p>

                  <p className="description_text_suport">
                    How did we change the project?
                  </p>
                  <p className="text_suport">
                    Based on Dr. Adejanildo's suggestions, we adapted the
                    project as follows:
                  </p>
                  <ul>
                    <li>
                      We chose Arduino as the foundation for the development of
                      DiagSyn, abandoning the smartphone camera-based
                      alternative.
                    </li>
                    <li>
                      We started using Tinkercad to prototype the system
                      electronically, allowing design adjustments without
                      additional material costs.
                    </li>
                    <li>
                      We structured the device with LEDs as the light source and
                      sensors positioned above the samples, ensuring more
                      accurate absorbance readings.
                    </li>
                    <li>
                      We integrated the low-cost and user-friendly perspective
                      into the design, aligning the project with the goal of
                      creating a practical and accessible solution for remote
                      regions with limited laboratory infrastructure.
                    </li>
                  </ul>
                </div>
              </div>
            </Accordion>
            <Accordion title="MARKET OPPORTUNITIES">
              <div className="step__container">
                <div className="practices__banner">
                  <img
                    src="https://static.igem.wiki/teams/5813/humanpratice/figura-13.svg"
                    alt="image 14"
                    className="image_14"
                  />
                  <p className="description_text_suport">
                    Who was interviewed?
                  </p>
                  <p>Detechta Diagnósticos e Vacinas</p>
                  <p className="text_suport">
                    Leandro Gonzaga (co-founder) and Bruno Cassaro (R&D
                    director) from Detechta, a Brazilian biotechnology startup
                    specialized in R&D for vaccines and in vitro diagnostics,
                    played a key role in validating the technical and commercial
                    relevance of DiagSyn.
                  </p>
                  <p className="description_text_suport">What did we hear?</p>
                  <ul>
                    <li>
                      The DiagSyn technology can be expanded beyond human
                      diagnostics, also finding applications in veterinary
                      diagnostics, a growing sector with increasing demand for
                      fast and accessible solutions.
                    </li>
                    <li>
                      The development of national products presents challenges
                      but is considered highly strategic for strengthening the
                      domestic market and reducing dependency on imports.
                    </li>
                    <li>
                      It is essential to invest in intellectual property
                      protection, such as patent filing, to ensure security and
                      credibility in future negotiations with private companies.
                    </li>
                    <li>
                      Dialogue between academia and companies is a promising
                      path to increase the technological maturity of the idea
                      and broaden its practical impact.
                    </li>
                  </ul>
                  <p className="description_text_suport">How did we reflect?</p>
                  <p className="text_suport">
                    During the conversation, we realized that the project has
                    great potential to solve a real and well-established problem
                    in Brazil, given the strong interest shown by the startup in
                    our project. They also highlighted the importance of
                    developing national solutions in this strategic sector,
                    reinforcing the role of strengthening biotechnology applied
                    to diagnostics.
                  </p>

                  <p className="description_text_suport">
                    How did we change the project?
                  </p>
                  <ul>
                    <li>
                      We began to consider adapting the device for other
                      diseases, opening new possibilities for application and
                      market expansion.
                    </li>
                    <li>
                      We incorporated into the project planning the evaluation
                      of intellectual property strategies (such as patents or
                      shared ownership) to ensure future viability in
                      partnerships and negotiations.
                    </li>
                    <li>
                      We reinforced the importance of bringing the project
                      closer to the academia-industry interface, recognizing
                      collaborations with startups like Detechta not only as
                      partners but also as potential pathways for technology
                      transfer and commercialization.
                    </li>
                  </ul>
                </div>
              </div>
            </Accordion>
            <Accordion title="INNOVATION AND INTELLECTUAL PROPERTY">
              <div className="step__container">
                <div className="practices__banner">
                  <img
                    src="https://static.igem.wiki/teams/5813/humanpratice/figura-14.svg"
                    alt="image 15"
                    className="image_15"
                  />
                  <p className="description_text_suport">
                    Who was interviewed?
                  </p>
                  <p>Inova UFRJ</p>
                  <p className="text_suport">
                    We interviewed Eduarda Soares, representing the Advanced IP
                    Strategy Center (NAVE-PI), and Paula Gobbis Patriarca, from
                    the Technology Transfer Office at UFRJ, to understand the
                    steps and strategies required for patenting the DiagSyn
                    project.
                  </p>
                  <p className="description_text_suport">What did we hear?</p>
                  <ul>
                    <li>
                      It is necessary to conduct a patent search to verify the
                      degree of innovation of the project.
                    </li>
                    <li>
                      There are several bureaucratic and documentary
                      requirements (such as NDAs and confidentiality agreements)
                      that must be fulfilled in order to release the prototype
                      for testing by interested companies.
                    </li>
                    <li>
                      The patenting process can begin even without all tests
                      completed, through a provisional application, allowing
                      additional information to be inserted later.
                    </li>
                    <li>
                      Intellectual property strategies strengthen investor
                      attraction, since a patent can be used as leverage in
                      negotiations.
                    </li>
                    <li>
                      InovaUFRJ can directly support the drafting and submission
                      of the patent application, as well as provide strategic
                      guidance in dealings with the private sector.
                    </li>
                  </ul>
                  <p className="description_text_suport">How did we reflect?</p>
                  <p className="text_suport">
                    InovaUFRJ, the university's innovation hub, plays a central
                    role in this process by assisting in the protection of
                    generated knowledge, technology transfer, and building
                    bridges with potential business partners. During the
                    conversation, we realized that both the multiepitope
                    proteins developed and the design of the detection device
                    have characteristics that justify patent protection.
                  </p>

                  <p className="description_text_suport">
                    How did we change the project?
                  </p>
                  <p>
                    Based on this guidance, we adapted our implementation
                    strategy to include:
                  </p>
                  <ul>
                    <li>
                      The start of drafting the provisional patent application,
                      ensuring early protection of the technology.
                    </li>
                    <li>
                      The structuring of formal documentation, such as
                      confidentiality agreements, to facilitate interactions
                      with partner companies.
                    </li>
                    <li>
                      The definition of an innovation and technology transfer
                      plan, considering intellectual property protection as an
                      essential step for market viability.
                    </li>
                    <li>
                      The incorporation of a broader vision of innovation and
                      public-private partnerships, aligning the project not only
                      with academic research but also with the biotechnology
                      business ecosystem.
                    </li>
                  </ul>
                </div>
              </div>
            </Accordion>
          </div>
          <div className="image__tag">
            <h1 className="spreading__container__text" id="4">
              4. Ethical and Social Evaluation
            </h1>
            <p className="subparagrath">
              The interview with Shana allowed us to carry out an assessment of
              the accessibility and equity of our project, taking into account
              ethical, social, and practical aspects to be considered in the
              development of DiagSyn:
            </p>
            <p className="subtitle">Accessibility</p>
            <p className="subparagrath">
              The reality described by Shana shows that the greatest barriers to
              diagnosing arboviruses in remote regions are not limited to the
              technology itself but to the lack of access to it. In this
              context, ensuring that the test is accessible is an ethical,
              social, and practical issue.
            </p>
            <div className="accordion__list">
              <ul>
                <li>
                  Ethical:{" "}
                  <strong style={{ color: "var(--third-color)" }}>
                    Making the test economically viable represents an act of
                    social justice, since the most vulnerable populations—such
                    as riverside communities, residents of small towns in Acre,
                    or in the Amazon—are the most affected by dengue, Zika, and
                    chikungunya. Developing a low-cost device acknowledges that
                    health is a right, not a privilege
                  </strong>
                </li>
                <li>
                  Social:{" "}
                  <strong style={{ color: "var(--third-color)" }}>
                    If the diagnostic kit is simple to use and affordable, it
                    can be applied in primary healthcare units and even in field
                    campaigns, expanding access to diagnosis for communities
                    that currently depend on long journeys or weeks of waiting
                    for laboratory results. This democratizes access and
                    strengthens epidemiological surveillance.
                  </strong>
                </li>
                <li>
                  Practical:{" "}
                  <strong style={{ color: "var(--third-color)" }}>
                    Strategies such as subsidized distribution, public supply
                    programs, and partnerships with health departments can
                    expand access in low-income communities. This model is
                    already adopted in vaccination campaigns and the
                    distribution of essential medicines, showing that public
                    health logistics can be adapted to include innovative
                    diagnostics.
                  </strong>
                </li>
              </ul>
            </div>
            <p className="subtitle">Equity</p>
            <p className="subparagrath">
              In addition to accessibility, it is essential to ensure that the
              implementation of the technology promotes equity—that is, that it
              reaches those who need it most first.
            </p>
            <div className="accordion__list">
              <ul>
                <li>
                  Ethical:{" "}
                  <strong style={{ color: "var(--third-color)" }}>
                    Populations in tropical countries and endemic regions must
                    be prioritized, ensuring that the technology is not
                    restricted to high-income markets. This ethical commitment
                    combats the historical inequality in the distribution of
                    medical innovations between developed and developing
                    countries.
                  </strong>
                </li>
                <li>
                  Social:{" "}
                  <strong style={{ color: "var(--third-color)" }}>
                    Prioritizing these populations contributes to reducing
                    inequalities in global health, strengthening public policies
                    in regions that bear the greatest burden of arboviruses. In
                    this way, in addition to directly benefiting local
                    communities, the project contributes to global health, since
                    outbreaks do not respect borders.
                  </strong>
                </li>
                <li>
                  Practical:{" "}
                  <strong style={{ color: "var(--third-color)" }}>
                    Implementation can take place through partnerships with
                    public health systems, such as the SUS in Brazil, and NGOs
                    already working in vulnerable communities. These actors have
                    both outreach capacity and local trust, which facilitates
                    the distribution and acceptance of new technologies. Joint
                    initiatives with state governments, such as the support
                    reported by the Acre State Health Department for research
                    projects, may be a strategic pathway to make the adoption of
                    the test feasible.
                  </strong>
                </li>
              </ul>
            </div>
          </div>
          <div className="image__tag">
            <h1 className="spreading__container__text" id="5">
              5. Education and Public Engagement
            </h1>
            <p className="subparagrath">
              The Rio Innovation Week is one of the largest innovation and
              technology events in Latin America. It brought together more than
              2,200 startups, 3,000 speakers from 20 countries, and 430
              exhibitions, exploring different areas related to science,
              innovation, and technology. Our team delivered a 10-minute pitch
              about DiagSyn and held a discussion circle with the audience to
              showcase the main points of innovation in our project, addressing
              some of the issues raised during the patient interviews. Our goal
              was to disseminate knowledge about diagnostics in Brazil in the
              context of arboviruses, taking science beyond the laboratory. With
              the presentation, we were able to promote debates on biotechnology
              and public health in Brazil, which were extremely important for
              raising public awareness of the problem and engaging them in
              thinking about solutions with us.
            </p>
            {/* <img
              src="https://static.igem.wiki/teams/5813/humanpratice/image-16.webp"
              alt="image 16"
              className="image_16"
            /> */}
            <iframe src="https://static.igem.wiki/teams/5813/humanpratice/riw-diagsyn-20250812-095526-0000-pptx.pdf" style={{ border: "0", width: "100%", height: "800px" }} ></iframe>
            <p className="subparagrath">
              Since we would be speaking with people of different ages and
              knowledge backgrounds, we decided to create a game to promote this
              knowledge in a playful and informative way{" "}
              <a
                style={{
                  color: "var(--secondary-color)",
                  textDecoration: "none",
                }}
                href="/rio-ufrj-brazil/education"
                target="_blank"
              >
                (see more in the Educational section)
              </a>
              . The game was named DiagSyn: Arboviruses Brazil. Inspired by the
              board game Pandemic, in this version participants play together to
              develop three diagnostic tests for the main arboviruses in Brazil
              (dengue, zika, and chikungunya), capable of detecting epidemic
              hotspots and curbing the spread of the virus. The game captured
              the audience's attention and stimulated interaction among
              participants, fostering discussions on the topic.
            </p>
            <p className="subparagrath">
              During the event, we received excellent feedback on our work. Our
              project was also featured in iG Saúde: “UFRJ develops innovative
              test for dengue diagnosis”{" "}
              <a
                href="https://saude.ig.com.br/2025-08-20/ufrj-desenvolve-teste-inovador-para-diagnostico-de-dengue.html"
                target="_blank"
                style={{
                  color: "var(--secondary-color)",
                  textDecoration: "none",
                }}
              >
                (Access here)
              </a>
              . Following this article, the biomedical startup Detechta reached
              out to us, expressing interest in commercializing our DiagSyn kit.
              In addition, we were invited to participate in an episode of the
              program Conexão UFRJ on Rádio UFRJ. In the interview, we discussed
              our projects at iGEM and our participation in the competition,
              also helping to promote synthetic biology{" "}
              <a
                href="https://open.spotify.com/episode/4KKgCEHdWGSzrLPaBSdJTt?si=nFg1k94WQ6mGJ0cBQmUkkg"
                target="_blank"
                style={{
                  color: "var(--secondary-color)",
                  textDecoration: "none",
                }}
              >
                (Listen here)
              </a>
              <a
                href="https://www.radio.ufrj.br/programas/sementes-da-ciencia_1/68036379"
                target="_blank"
                style={{
                  color: "var(--secondary-color)",
                  textDecoration: "none",
                }}
              >
                (or here)
              </a>
              .
            </p>
          </div>
          <div className="image__tag">
            <h1 className="spreading__container__text" id="6">
              6. Connection with the United Nations Sustainable Development
              Goals (SDGs)
            </h1>
            <p className="subparagrath">
              The development of our bio-input for diagnostics was guided by
              design decisions and implementation strategies directly aligned
              with Sustainable Development Goals (SDGs) 3, 9, 10, 12, and 17.
              The project seeks not only to improve the accuracy and
              accessibility of arbovirus diagnostics but also to foster national
              innovation, reduce inequalities in access to healthcare,
              strengthen sustainable production chains, and stimulate
              partnerships between academia, industry, and society—thus making a
              concrete contribution to global health and development targets.
            </p>
            <img
              src="https://static.igem.wiki/teams/5813/humanpratice/image-17.webp"
              alt="imagem 17"
              className="image_17"
            />
          </div>
          <div className="image__tag">
            <h1 className="spreading__container__text" id="7">
              7. Conclusion
            </h1>
            <p className="subparagrath">
              The development of DiagSyn was guided by design decisions and
              implementation strategies that directly address the social,
              technical, and scientific demands identified throughout the Human
              Practices process. Each project choice sought to combine
              scientific rigor with real-world applicability, ensuring that the
              device is accessible, accurate, validated, and socially accepted.
              Thus, the focus on accessibility and social justice guided the
              creation of a portable, low-cost, and easy-to-use device, designed
              to reach communities with limited laboratory infrastructure. The
              speed and accuracy of diagnosis, guaranteed by choosing Arduino
              over smartphone cameras, respond to a direct demand from patients,
              who reported delays as the main current obstacle.
            </p>
            <p className="subparagrath">
              Scientific and technical validation, through tools such as
              Tinkercad, reinforces the credibility and feasibility of the
              product, while its applicability in different contexts—such as
              veterinary diagnostics suggested by Detechta—broadens its
              potential for innovation and market expansion. In addition,
              integration with public policies and collective health, through
              partnerships with the SUS, NGOs, and startups, ensures that the
              device can serve high-demand scenarios such as medical missions.
              Finally, the emphasis on social and cultural acceptance, with a
              focus on “from the community, for the community” solutions,
              strengthens public trust and adherence to a national technology.
            </p>
            <p className="subparagrath">
              At the same time, it is important to recognize that education in
              Brazil, marked by structural flaws and unequal access, directly
              impacts the population's level of knowledge about public health
              issues such as arboviruses. The lack of solid science education
              and effective awareness programs often leads to misinformation,
              low adherence to preventive measures, and delays in seeking proper
              medical care. In this context, universities play a fundamental
              role: beyond training qualified professionals, they act as agents
              of social transformation through outreach projects, educational
              campaigns, the development of accessible technologies, and the
              production of scientific knowledge tailored to local realities. By
              bridging these educational gaps, universities not only expand
              access to reliable information but also empower communities to
              engage in prevention and disease control.
            </p>
            <p className="subparagrath">
              This set of choices demonstrates that DiagSyn is not merely a
              biomedical innovation, but rather a participatory and sustainable
              solution capable of transforming arbovirus diagnostics in Brazil
              and other tropical countries—strengthened by the essential role of
              education and academia in translating scientific knowledge into
              tangible social impact.
            </p>
          </div>
        </article>
        <aside className="sidebar">
          <ul>
            <li>
              <a href="#overview" className="sumario">
                Overview
              </a>
            </li>
            <li>
              <a href="#1" className="sumario">
                Stakeholder Mapping
              </a>
            </li>
            <li>
              <a href="#2" className="sumario">
                Identifying and Understanding the Real Problem
              </a>
            </li>
            <li>
              <a href="#3" className="sumario">
                Integrated Human Practices
              </a>
            </li>
            <li>
              <a href="#4" className="sumario">
                Ethical and Social Evaluation
              </a>
            </li>
            <li>
              <a href="#5" className="sumario">
                Education and Public Engagement
              </a>
            </li>
            <li>
              <a href="#6" className="sumario">
                Connection with the United Nations Sustainable Development Goals
                (SDGs)
              </a>
            </li>
            <li>
              <a href="#7" className="sumario">
                Conclusion
              </a>
            </li>
          </ul>
        </aside>
      </section>
      <div className="liners"></div>
    </>
  );
}
