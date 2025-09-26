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
