import { Accordion } from "../components_screens/accordion";

export function HumanPractices() {
  return (
    <>
      <header className="human__practices__header__container">
        <img src="https://static.igem.wiki/teams/5813/humanpratice/human-pratice.webp" alt="human practices banner" className="human__practices__banner" />
      </header>
      <section className="content__grid">
        <article className="content">
          <div className="image__tag">
            <h1 className="spreading__container__text" id="overview">Overview</h1>
            <p className="subparagrath">During the development of our project, from the ideation phase to benchwork, our team understood that Human Practices (HP) refers to the set of actions, reflections, and interactions that we must undertake to ensure that the technology is not developed in isolation, but rather integrated into society and the real world. This is essential because all scientific work, especially those focused on public health, must be conceived beyond the laboratory, taking into account social, ethical, environmental, safety, legal, and economic impacts. With this in mind, we established a set of guiding questions that allowed us to build a bridge between science and society, ensuring that the team designed something not only technically solid, but also responsible, useful, and accepted by people: the DiagSyn.</p>
          </div>

          <div className="practices__list">
            <ul>
              <li>Who will benefit from our technology?</li>
              <li>What ethical, legal, or cultural barriers might hinder its application?</li>
              <li>Is our project accessible to those who need it the most?</li>
              <li>How can we minimize environmental and biosafety risks?</li>
              <li>What do experts and the community think about our solution?</li>
            </ul>
          </div>
          <div>
            <p className="subparagrath">
              Here we were able to answer the questions above by meeting some clear objectives, such as stakeholder engagement,
              assessment of ethical, social, environmental, and biosafety impacts, direct integration of reflections into the technical design, community engagement,
              and alignment with the Sustainable Development Goals (SDGs) to address global health needs. We summarized the development methodology of our HP based on
              the image below:
            </p>
            <img src="https://static.igem.wiki/teams/5813/humanpratice/practice-1.webp" alt="image 1" className="image_1" />
          </div>

          <div className="image__tag">
            <h1 className="spreading__container__text" id="1">1. Stakeholder Mapping</h1>
            <p className="subparagrath">To answer these questions, we first defined who the project's stakeholders would be. Then, we conducted an initial brainstorming session to list all the people, groups, and/or institutions that could be affected by or have an interest in DiagSyn. This included everyone from end users (patients, physicians) to regulators (ANVISA), funders, industry, NGOs, and communities affected by arboviruses. We then classified the stakeholders into categories such as primary, secondary, and tertiary. Primary stakeholders are those directly affected by or who will use the product: patients, physicians, and laboratories. Secondary stakeholders are those who do not directly use the product but have influence, such as ANVISA, the Ministry of Health, medical associations, pharmaceutical companies, diagnostic companies, etc. Tertiary stakeholders are those who can either support or hinder the process, such as health NGOs, the media, the scientific community, and investors.</p>
            <Accordion title="Quadruple Helix Framework">
              <div className="step__container">
                <p className="subparagrath">We explored the Quadruple Helix model to identify and establish our stakeholders, as it is widely used in innovation and biotechnology studies. This model enables the systematic identification and organization of the different stakeholders involved in the development of new technologies. It structures the actors into four main spheres, facilitating analysis and engagement with those who exert direct or indirect influence on the processes of research, validation, and market insertion.</p>
                <img src="https://static.igem.wiki/teams/5813/humanpratice/image2.webp" alt="image 2" className="image__2" />
                <p className="subparagrath">The first sphere refers to civil society. Here, we included primary care physicians and nurses, who understand the real challenges in diagnosing arboviruses, as well as patients in endemic regions — that is, the communities directly impacted by the proposed solution. They provided us with valuable insights regarding tests, trust, and accessibility. The second sphere corresponds to industry and companies, where we included startups, laboratories, manufacturers, and potential investors in the healthcare and diagnostics sector, who can contribute to the production, funding, and scaling of the technology. Their input was essential for understanding market-related issues and establishing strategic partnerships. The third sphere concerns government and regulators, encompassing agencies responsible for public policies, regulations, and legal approvals. These stakeholders were crucial to understanding the legal requirements for approval and the ethical and regulatory aspects needed to introduce DiagSyn into the market. Finally, the fourth sphere includes academia and research, where we considered universities, research centers, and experts responsible for providing the scientific-technical foundation and methodological validation. Here, we engaged with researchers and laboratories within the university who provided us with insights on scientific validation, scalability, and new approaches for application.</p>
                <p className="subparagrath">The use of the Quadruple Helix framework, therefore, contributed to a more comprehensive and participatory methodological approach, enabling us to map stakeholder groups in a structured way. This will guide the collection of information through interviews and ensure that the development of DiagSyn remains aligned with the real demands of society, regulatory requirements, and the project’s goals of social and scientific impact.</p>
              </div>
            </Accordion>
          </div>

          <div className="image__tag">
            <h1 className="spreading__container__text" id="2">2. Identifying and Understanding the Real Problem</h1>
            <p className="subparagrath">We established initial contact with the public through questionnaires, which served to understand general aspects of the problem and to outline possible paths to move forward with the development of the idea.</p>
            <Accordion title="Listening to Doctors and Nurses">
              <div className="step__container">
                <p className="subparagrath">We decided to listen to healthcare professionals who had already received patients presenting with one of the arboviruses: dengue, Zika, or chikungunya. They reported that they frequently attend patients with arbovirus symptoms, with the most predominant being fever and muscle/joint pain, followed by headache and nausea.</p>
                <p className="subparagrath">All professionals reported that the symptomatic overlap among different arboviruses represents one of the main challenges faced in clinical practice. Another relevant point is seasonality: all interviewed professionals associated a higher incidence of cases with the summer, a period of greater vector proliferation due to favorable climatic conditions such as heavy rainfall and high temperatures.</p>
                <img src="https://static.igem.wiki/teams/5813/humanpratice/image-3.webp" alt="image 3" className="image__3" />
                <p className="subparagrath">In the diagnostic process, about 66.7% of professionals reported the primary use of serological tests, while 33.3% said they prioritized RT-PCR (molecular testing). However, according to most respondents, molecular testing is perceived as more efficient and is considered the most reliable method for confirming cases, although it is also the most expensive. Even so, the limited availability of this test in the public health system and in peripheral units restricts its use, perpetuating the reliance on serological tests, which are often inconclusive.</p>
                <p className="subparagrath">The interviewees reported several factors that contribute to misdiagnoses and reduce the accuracy of the tools currently in use. The main challenges highlighted for diagnosis were:</p>
                <div className="accordion__list">
                  <ul>
                    <li>Inconclusive test results, especially in serological assays;</li>
                    <li>Similar symptomatology among different arboviruses;</li>
                    <li>Cross-reactions between viruses, such as dengue and Zika;</li>
                    <li>Cases of coinfection;</li>
                    <li>Asymptomatic cases, which hinder early detection.</li>
                  </ul>
                </div>
                <p className="subparagrath">A particularly concerning finding was the unanimous perception among professionals that diagnostic errors occur in as many as 1 out of every 3 patients seen. This high rate demonstrates the fragility of current diagnostic strategies and reinforces the need to review the protocols currently employed.</p>
                <p className="subparagrath">The respondents pointed out that inaccurate diagnosis significantly affects the clinical progression of patients and compromises their long-term quality of life. The main impacts reported were:</p>
                <div className="accordion__list">
                  <ul>
                    <li>Delays in appropriate treatment;</li>
                    <li>Clinical complications during the disease (greater risk of worsening);</li>
                    <li>Increased likelihood of sequelae.</li>
                  </ul>
                </div>
                <p className="subparagrath">Overall, the analysis of healthcare professionals’ perceptions highlights that arbovirus diagnosis in Brazil faces major challenges. The predominance of low-specificity serological methods, the inherent difficulties of clinical overlap among diseases, and the limited access to molecular techniques result in a high rate of diagnostic errors. These factors directly affect clinical management and expose patients to additional risks, underscoring the urgency of innovative and accessible strategies to improve arbovirus diagnosis in the country.</p>
              </div>
            </Accordion>
            <Accordion title="Listening to Patients">
              <div className="step__container">
                <p className="subparagrath">On the other hand, we also sought to hear from those directly affected by the disease: the patients. The analysis of the responses collected through the questionnaire highlights several challenges faced by everyone in the context of arboviruses in Brazil. Among the 15 participants, 66.7% had already contracted dengue, Zika, or chikungunya, while 46.7% reported knowing someone who had also been diagnosed with these diseases, reinforcing their high prevalence in the population. Most respondents believe that the incidence is higher in urban areas, which aligns with outbreak scenarios linked to population density and environmental conditions that favor the proliferation of Aedes aegypti</p>
                <img src="https://static.igem.wiki/teams/5813/humanpratice/image-4.webp" alt="image 4" className="image_4" />
                <p className="subparagrath">Regarding diagnosis, 53.3% of respondents reported having faced difficulties, such as uncertainty in diagnosis or lack of precise options, and 66.7% had already experienced or witnessed complications resulting from false diagnoses. This fragility is compounded by the fact that only 20% stated they knew how to differentiate the symptoms of dengue, Zika, and chikungunya, as also reported by healthcare professionals.</p>
                <img src="https://static.igem.wiki/teams/5813/humanpratice/image-5.webp" alt="image 5" className="image 5" />
                <p className="subparagrath">Another relevant point is access to treatment: 33.3% stated that they waited 1 to 3 days to seek medical care after the onset of symptoms, while another 33.3% only sought help in severe situations. This delay may be related to difficulties in accessing healthcare services. In addition, 80% of respondents reported persistent sequelae, such as joint arthritis and neurological alterations, highlighting the long-term impact of arboviral diseases on public health.
                </p>
                <img src="https://static.igem.wiki/teams/5813/humanpratice/image-6.webp" alt="image 6" className="image_6" />
                <p className="subparagrath">When asked about prevention, 66.7% highlighted the importance of using repellents, and 20% emphasized collective measures such as cleaning areas prone to the proliferation of transmitting mosquitoes. This demonstrates a perception that responsibility is shared between individuals and public authorities, but still limited given the complexity of vector control.
                </p>
                <p className="subparagrath">Finally, unanimity was clear regarding the need for technological advances: 100% of participants considered it very important to develop national diagnostic tests that are more efficient, accessible, lower-cost, and capable of being applied on a large scale, especially in regions with low healthcare infrastructure.
                </p>
              </div>
            </Accordion>
            <Accordion title="Report of Experiences">
              <div className="step__container">
                <h1 className="spreading__container__text">Challenges and Reflections on the Diagnosis of Arboviruses</h1>
                <p className="subparagrath">After collecting the data, we invited some interviewees for an informal conversation about their experience with the disease, particularly in the context of diagnosis. The purpose of this initiative was to provide space for these individuals to share the problems they faced, the possible changes that could be made, and to disseminate knowledge on the subject.</p>
                <div className="practices__banner">
                  <img src="https://static.igem.wiki/teams/5813/humanpratice/image-7.webp" alt="image 7" className="image_7" />
                  <p className="description_text">The Interviewee's Account: Rhana Medeiros Leonissa, 22 years old, dance teacher and Physical Education student, shared her experience of contracting Zika during adolescence, at the age of 13.</p>
                  <p className="text_suport">Her first symptoms were intense fatigue and skin rashes, followed the next day by a mild headache. Despite these signs, Rhana did not seek immediate medical care. Interestingly, she did not undergo any confirmatory test. The diagnosis was assumed as common knowledge, based on the history of the region, which had reported many Zika cases at the same time. This aspect illustrates a recurring reality in Brazil: the underreporting of Zika cases.</p>
                  <p className="text_suport">During the process, Rhana even considered the possibility that she might be dealing with an allergy, reinforcing the difficulty patients face in distinguishing between arbovirus symptoms and those of other conditions. Nevertheless, she did not experience chronic symptoms or later complications, and her recovery was quick. From a social perspective, the rashes on her skin caused fear among people around her, who were afraid of contagion, reflecting the lack of information regarding a disease transmitted by mosquito vectors rather than through the air. Rhana also reported that her prior knowledge about Zika was very limited, as she had learned mostly about dengue in schools and news reports, which underscores the need for health education and broader awareness campaigns.</p>
                  <p className="text_suport">In her view, the most important aspect of a diagnostic test is speed and less invasive methods. This point highlights the importance of technologies that combine practicality and agility, especially since delayed diagnosis can compromise the choice of appropriate treatment.</p>
                  <p className="text_suport">This individual experience, although seemingly simple, reflects structural challenges in addressing arboviruses in Brazil: lack of access to confirmatory tests, frequent diagnostic confusion, social impacts of illness, and gaps in information. At the same time, it shows that the population values quick, accessible, and educational solutions, which serve as a foundation for the development of new diagnostic bio-inputs and more effective public policies.</p>
                </div>
              </div>
              <div className="step__container">
                <h1 className="spreading__container__text">Experience of patient with Dengue</h1>
                <div className="practices__banner">
                  <img src="https://static.igem.wiki/teams/5813/humanpratice/image-7.webp" alt="image 7" className="image_7" />
                  <p className="description_text">The case of Danilo Ventilari, 23 years old, a marketing student who contracted dengue this year, highlights the challenges of arbovirus diagnosis in Brazil.</p>
                  <p className="text_suport">His initial symptoms—pain behind the eyes, headache, fatigue, and body aches—were common but nonspecific, making it difficult to distinguish between dengue, Zika, chikungunya, and even colds. Believing it to be an allergic reaction or a cold, Danilo waited two days before seeking care. At the health center, he underwent a COVID-19 test and a blood test, but confirmation of dengue took seven days, exposing issues of access, cost, and delays in results that compromise patient safety.</p>
                  <p className="text_suport">Treatment included dipyrone, intravenous hydration, and bromopride, yet fatigue persisted for a week, showing that the effects of the disease can extend beyond the acute phase. For Danilo, speed in diagnosis is the key factor, both to guide treatment and to reduce anxiety. He also emphasized the importance of a national test—more accessible and better suited to local realities.</p>
                  <p className="text_suport">In his final message to researchers, he stressed the need to advance towards faster and more effective diagnostic solutions: “Keep working to change this reality for the better.” His account underscores not only the individual experience but also the urgent social demand for diagnostic innovation, which is essential to address recurring epidemics in Brazil.</p>
                </div>
              </div>
              <div className="step__container">
                <h1 className="spreading__container__text">Experience of patient with Chikungunya</h1>
                <div className="practices__banner">
                  <img src="https://static.igem.wiki/teams/5813/humanpratice/image-7.webp" alt="image 7" className="image_7" />
                  <p className="description_text"> Her first chikungunya symptoms—swollen knee, high fever, and body aches—led her to seek medical care right away. However, despite the clear severity of her condition, the first doctor did not request laboratory tests; only during a second consultation was a serological test ordered, which confirmed the infection.</p>
                  <p className="text_suport">One of the most striking aspects of her experience was the sequelae, such as ankle swelling and persistent knee pain, which required corticosteroid treatment for two years. These aftereffects directly impacted her professional and personal life, making it difficult to teach, stand for long periods, and climb stairs, as well as hindering her weight loss treatment. This underscores that arboviruses are not merely transient problems but can have lasting impacts on quality of life.</p>
                  <p className="text_suport">When evaluating available tests, Rosane emphasized the importance of accessibility, speed, accuracy, and affordability—a combination rarely achieved by current technologies. Asked about her willingness to adopt new technologies, she stated she would use a national, low-cost, and more precise test, recognizing the importance of locally developed solutions to meet the needs of Brazil's healthcare system.</p>
                  <p className="text_suport">In her final message to researchers, she reinforced the relevance of scientific work: “You must continue researching, seeking new knowledge for the good of society, to positively impact daily life.”</p>
                </div>
              </div>
            </Accordion>
            <Accordion title="Conclusions from the Questionnaires and Interviews">
              <div className="step__container">
                <p className="subparagrath">During the interviews conducted with patients, a common set of symptoms was identified, including loss of appetite and body pain, which significantly affect recovery and overall well-being. In response to these findings, our team developed a practical and accessible recipe book that highlights healthy foods and ingredients known to support symptom relief and improve nutritional intake during arbovirus infections. This initiative goes beyond diagnostics, addressing patient's daily needs and promoting a holistic view of healthcare. By providing science-based yet easy-to-follow recipes, we aim to empower communities with knowledge and practical tools that contribute to health, prevention, and quality of life. This approach not only reflects the direct input of patients but also strengthens the connection between our project and society, aligning with the principles of accessibility, social responsibility, and sustainable development.</p>
                <img src="#" alt="image 10" />
              </div>
            </Accordion>
          </div>
          <div className="image__tag">
            <h1 className="spreading__container__text" id="3">3. Integrated Human Practices</h1>
            <p className="subparagrath">Based on all the conversations held with healthcare professionals and patients who have experienced arboviruses, several key points emerged that prompted reflection:</p>
            <div className="accordion__list">
              <ul>
                <li>Difficulty accessing tests: <strong style={{ color: "var(--third-color)" }}>financial cost, delays in sample collection, and limited availability of exams. There is clear appreciation for a national, accessible, and accurate test designed to meet local realities, with a focus on communities.</strong></li>
                <li>Delays in confirmation: <strong style={{ color: "var(--third-color)" }}>confirmatory results took three to seven days, hindering both clinical management and patient safety. Patients see speed in diagnosis as the central factor for improving their experience, reducing anxiety, and guiding treatment. The accounts reinforce that faster diagnostic technologies not only help individuals but also strengthen epidemiological surveillance.</strong></li>
                <li>Current methodologies are unsatisfactory: <strong style={{ color: "var(--third-color)" }}>there is a clear social demand for diagnostic innovation capable of reducing inequalities and changing the reality of public health in the face of arboviruses.</strong></li>
                <li>Social and personal impacts: <strong style={{ color: "var(--third-color)" }}>persistent fatigue after the acute phase, delayed return to work, and ongoing misinformation in the community regarding modes of transmission and management.</strong></li>
              </ul>
            </div>
            <h2 className="subtitle" >How did we change the project?</h2>
            <p className="subparagrath">Based on this feedback, we reinforced the need for DiagSyn to prioritize speed, efficiency, and accessibility in diagnostics, ensuring that results can be obtained reliably within a few hours, directly at primary healthcare units or through community campaigns. Moreover, patient input strengthened our commitment to maintaining the national and community-based character of the technology, investing in solutions that address Brazil's social realities rather than solely the high-cost market. Finally, the reported impact on work and daily life inspired us to view DiagSyn not only as a clinical diagnostic tool but also as an instrument of epidemiological surveillance, capable of contributing to rapid response in epidemic scenarios.</p>
            <h2 className="subtitle" >Going further…</h2>
            <p className="subparagrath">One interesting aspect we observed in all the conversations held with stakeholders was that, little by little, we were adapting the project according to the real needs of the public. This gradually created an internal design loop effect, in which our team went through three important process stages:</p>
            <div className="accordion__list">
              <ol>
                <li>What did we hear?</li>
                <li>How did we reflect?</li>
                <li>How did we change the project?</li>
              </ol>
              <p className="subparagrath">This illustrates how Human Practices influenced the team's technical decisions, being an activity of great importance and relevance for the project's development</p>
              <p className="subparagrath">We defined the conversations into four pillars that highlighted the product's values, needs, and characteristics: Idea Validation, Application, Market Opportunities, and Innovation and Intellectual Property</p>
            </div>
            <Accordion title="IDEA VALIDATION">
              <div className="step__container">
                <div className="practices__banner">
                  <img src="https://static.igem.wiki/teams/5813/humanpratice/image-12.webp" alt="image 12" className="image_12" />
                  <p className="description_text_suport">Who was interviewed?</p>
                  <p>Shana Barroso</p>
                  <p className="text_suport">Expert in molecular diagnosis of medical viruses and clinical research, specializing in the detection of influenza viruses and arboviruses using techniques such as RT-PCR and RT-qPCR. Experienced in virus isolation, characterization, serological assay development, and small animal model experimentation, focusing on respiratory and arboviral infections. Worked for 8 years at Hospital Naval Marcílio Dias and participated in missions from Manaus to Acre, Brazil.</p>
                  <p className="description_text_suport">Who was interviewed?</p>
                  <ol>
                    <li>Delays in diagnosis:</li>
                    <p>
                      <ol type="a">
                        <li>In small towns, such as Porto Walter, sample collection for arboviruses takes place only once a week.</li>
                        <li>Results may take up to 20 days to be returned, making them clinically unusable.</li>
                        <li>Riverside patients often travel between 6 hours and 2 days to reach a diagnostic center.</li>
                      </ol>
                    </p>
                    <li>Limited infrastructure:</li>
                    <p>
                      <ol type="a">
                        <li>Mobile units have only basic equipment (centrifuges, pipettes) and lack spectrophotometers.</li>
                        <li>This makes it unfeasible to apply techniques such as ELISA directly in the field.</li>
                      </ol>
                    </p>
                    <li>Restricted use of rapid tests:</li>
                    <p>
                      <ol type="a">
                        <li>During outbreaks, only rapid tests for dengue are usually employed.</li>
                        <li>This leads to diagnostic errors and underreporting of Zika and chikungunya.</li>
                      </ol>
                    </p>
                    <li>Ideal device profile:</li>
                    <p>
                      <ol type="a">
                        <li>It must be portable, fast, practical, and reliable, suitable for high demand and the limited time available during medical missions.</li>
                        <li>Although initial adherence by professionals may be low, validation by health authorities and demonstrated efficiency would increase acceptance.</li>
                      </ol>
                    </p>
                    <li>Execution time:</li>
                    <p>
                      <ol type="a">
                        <li>A test lasting around 40 minutes may not be feasible for immediate clinical use during short consultations but would have great value for epidemiological surveillance.</li>
                      </ol>
                    </p>
                    <li>Institutional receptiveness:</li>
                    <p>
                      <ol type="a">
                        <li>Health departments, such as Acre's, have shown openness to supporting research and testing, offering logistics and support for projects that provide concrete solutions.</li>
                      </ol>
                    </p>
                  </ol>
                  <p className="description_text_suport">How did we reflect?</p>
                  <p className="text_suport">With her background in arbovirus detection, experience using techniques such as RT-PCR/RT-qPCR, and practical work in hospitals and itinerant missions, Shana provided an essential perspective on the challenges of diagnosing arboviruses in remote areas. This interview was fundamental in validating and refining our project proposal, DiagSyn, a portable absorbance detection device for multiepitope protein-based tests.</p>
                  <p className="description_text_suport">How did we change the project?</p>
                  <p className="text_suport">Based on Shana's insights, we made the following adjustments and reflections:</p>
                  <ul>
                    <li><strong style={{ color: "#1F7559", fontFamily: "var(--first-family)", fontWeight: "bold" }}>Focus on portability:</strong> we reinforced the design so that the device would be lightweight and durable, capable of being transported on boats and mobile units without the need for a structured laboratory.</li>
                    <li><strong style={{ color: "#1F7559", fontFamily: "var(--first-family)", fontWeight: "bold" }}>Speed and simplicity:</strong> we prioritized a quick and intuitive usage protocol, allowing physicians on medical missions to operate it without advanced training.</li>
                    <li><strong style={{ color: "#1F7559", fontFamily: "var(--first-family)", fontWeight: "bold" }}>Dual application:</strong> we adjusted the proposal to cover both rapid clinical use when possible and, most importantly, applications in epidemiological surveillance, generating useful data even when consultation time is limited.</li>
                    <li><strong style={{ color: "#1F7559", fontFamily: "var(--first-family)", fontWeight: "bold" }}>Institutional validation: </strong>we considered, as a future strategy, involving health departments and NGOs from the outset, increasing the device's acceptance and applicability.</li>
                    <li><strong style={{ color: "#1F7559", fontFamily: "var(--first-family)", fontWeight: "bold" }}>Cost-effectiveness: </strong>we maintained the focus on low cost, since resource scarcity in the regions served makes it unfeasible to rely on expensive equipment and imported supplies</li>
                  </ul>
                </div>
              </div>
            </Accordion>

            <Accordion title="APPLICATION">
              <div className="step__container">
                <div className="practices__banner">
                  <img src="https://static.igem.wiki/teams/5813/humanpratice/image-13.webp" alt="image 12" className="image_13" />
                  <p className="description_text_suport">Who was interviewed?</p>
                  <p>Adejanildo Pereira</p>
                  <p className="text_suport">To improve our project, we had the opportunity to interview Dr. Adejanildo Pereira, a researcher at UFRJ and CTO of the startup Synth Biotech. With extensive experience in industrial biotechnology and bioproduct development, he creates solutions that integrate biotechnology, data science, and artificial intelligence (AI). He currently leads projects focused on developing rapid analytical methodologies for assessing the ecotoxicity of effluents, using enzymes, microorganisms, digital imaging, and AI algorithms.</p>
                  <p className="description_text_suport">What did we hear?</p>
                  <ol>
                    <li>During the interview, we identified that:</li>
                    <p>
                      <ul style={{ listStyleType: 'disc' }}>
                        <li>The use of smartphones for absorbance analysis presents accuracy limitations. Although it is a low-cost alternative, the literature shows that this method tends to generate significant errors, which would compromise diagnostic reliability.</li>
                        <li>Arduino emerges as a more viable and robust alternative, allowing greater control over light emission (via LEDs) and detection through sensors, in addition to being simpler to program compared to the complexity of smartphone-based computer vision systems.</li>
                        <li>The Tinkercad tool can be used for the in silico assembly of the device, facilitating the simulation and validation of the electronic design before physical construction.</li>
                        <li>The cost-benefit feasibility is favorable to Arduino, since the hardware is low-cost, accessible in Brazil, and allows customization for different project needs.</li>
                      </ul>
                    </p>
                  </ol>
                  <p className="description_text_suport">What did we hear?</p>
                  <p className="text_suport">Dr. Adejanildo's experience in industrial biotechnology, rapid analytical methodologies, and the integration of biology with artificial intelligence brought a practical and applied perspective to our challenge: making the device more accessible, reliable, and simple to use. The conversation focused on technological alternatives for building the device, especially on the comparison between using Arduino and smartphone-based software for reading sample absorbance.</p>
                   
                  <p className="description_text_suport">How did we change the project?</p>
                  <p className="text_suport">Based on Dr. Adejanildo’s suggestions, we adapted the project as follows:</p>
                  <ul>
                    <li>We chose Arduino as the foundation for the development of DiagSyn, abandoning the smartphone camera-based alternative.</li>
                    <li>We started using Tinkercad to prototype the system electronically, allowing design adjustments without additional material costs.</li>
                    <li>We structured the device with LEDs as the light source and sensors positioned above the samples, ensuring more accurate absorbance readings.</li>
                    <li>We integrated the low-cost and user-friendly perspective into the design, aligning the project with the goal of creating a practical and accessible solution for remote regions with limited laboratory infrastructure.</li>
                  </ul>
                </div>
              </div>
            </Accordion>

          </div>
        </article>
        <aside className="sidebar">
          <ul>
            <li><a href="#overview" className="sumario">Overview</a></li>
            <li><a href="#1" className="sumario">Stakeholder Mapping</a></li>
            <li><a href="#2" className="sumario">Identifying and Understanding the Real Problem</a></li>
            <li><a href="#3" className="sumario">Integrated Human Practices</a></li>
            <li><a href="#4" className="sumario">Ethical and Social Evaluation</a></li>
            <li><a href="#5" className="sumario">Education and Public Engagement</a></li>
            <li><a href="#6" className="sumario">Connection with the United Nations Sustainable Development Goals (SDGs)</a></li>
            <li><a href="#7" className="sumario">Conclusion</a></li>
          </ul>

        </aside>
      </section>
      <div className="liners"></div>
    </>
  );
}
