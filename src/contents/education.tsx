import { Accordion } from "../components_screens/accordion";

export function Education() {
  return (
    <>
      <header className="header__education__container">
        <img
          src="https://static.igem.wiki/teams/5813/educacional/capa-educacional-juntas.svg"
          alt="banner"
          className="education__banner"
        />
      </header>

      <section className="content__grid">
        <article className="content">
          <div className="description_container">
            <div>
              <h1 className="title__education" id="ourgoal">
                Our goal
              </h1>
              <p className="paragraph__education">
                In Brazil, access to quality education remains deeply unequal
                and, in many contexts, quite precarious. Guided by this
                conviction expressed by Nelson Mandela, we use scientific
                education to change the public perception of science, focusing
                on the fight against mosquito-transmitted arboviruses and
                synthetic biology. With each workshop, game, or educational
                activity, we transform classrooms and public spaces into living
                laboratories for learning. We included a range of activities,
                that vary from a Memory Game and a recipe book, which teach
                about nutrition during a dengue infection, to the Antigen vs.
                Antibody activity which simulates the human body’s defense
                system. Our initiatives demonstrate that learning science can be
                fun, inclusive, and transformative. More than just informing, we
                aim to generate lasting social impact by empowering multipliers
                who can carry this knowledge beyond our activities.
              </p>
              <p className="paragraph__education">
                {" "}
                Our initiatives were designed to engage different audiences:
                children, youth, the general community, and school professionals
                always in a creative, accessible, and transformative way. For
                each of the activities we prepared a detailed handbook to
                support future IGEM teams who may want to better understand or
                even reproduce these activities.{" "}
              </p>
            </div>
            <section className="education__section">
              <div>
                <h2 className="spreading__container__text" id="children">
                  1. Children (elementary school)
                </h2>

                <ul className="subtitle" id="Biology_Workshop">
                  <li>Biology Workshop - Escola Municipal Machado de Assis </li>
                </ul>
                <p className="subparagrath">
                  On August 18th, we visited this school and we had the
                  opportunity to reach a community with greater social
                  vulnerability in our city, composed mainly of children aged
                  10-14 who had never heard of synthetic biology and many of
                  whom were unfamiliar with the concept of a university. This
                  first interaction was transformative: we showed that science
                  is not something distant, but rather accessible and part of
                  everyday life.
                </p>
                <h4 className="title__cascade">What did we do?</h4>
                <img
                  src="https://static.igem.wiki/teams/5813/educacional/palestradna.svg"
                  alt="palestra"
                  className="palestra__image"
                />
                <p className="subparagrath">
                  Before each event, we create a dialogue with the teachers. We
                  ask the professors about the childrens background knowledge to
                  have a starting point. We realized that many of them did not
                  have a clear understanding of what a cell is or where DNA is
                  located, and at this age they also knew very little about DNA
                  itself or how dengue is transmitted. With this in mind, we
                  designed an introductory lesson.
                </p>
                <p className="subparagrath">
                  The activity began in a classroom giving the students a simple
                  explanation about DNA, showing how scientists use this
                  knowledge to understand and even modify cells for health
                  benefits. Afterwards, we introduced the topic of dengue,
                  discussed its symptoms, methods of prevention, and the role of
                  science in combating arboviruses.
                </p>
                <p className="subparagrath">
                  Following the introduction, we carried out three interactive
                  workshops:
                </p>
              </div>
              <div>
                <Accordion title="Functional DNA">
                  <img
                    src="https://static.igem.wiki/teams/5813/educacional/dnafuncional.svg"
                    alt="dna funcional"
                    className="palestra__image"
                  />
                  <p className="subparagrath">
                    To reinforce the concept of DNA replication, we revisited
                    the topic of nitrogenous bases and designed an activity in
                    which the children acted as real DNA polymerases. They
                    replicated sequences and learned about the DNA building
                    blocks while participating in a dynamic and playful activity
                    full of movement. In our handbook, you can gain a better
                    understanding of how this activity works.
                  </p>
                  <p className="ancor__education">
                    Please click the links below to download the handbook in the
                    language version you need:{" "}
                    <a
                      href="https://static.igem.wiki/teams/5813/educacional/dna-funcional-pt.pdf"
                      className="subtitle"
                    >
                      [Portuguese]
                    </a>{" "}
                    <a
                      href="https://static.igem.wiki/teams/5813/educacional/functional-dna.pdf"
                      target="_blank"
                      className="subtitle"
                    >
                      [English]
                    </a>
                  </p>
                </Accordion>
                <Accordion title="Antigen vs Antibody target shooting">
                  <img
                    src="https://static.igem.wiki/teams/5813/educacional/antigenoxanticorpo.svg"
                    alt="corpo"
                    className="palestra__image"
                  />
                  <p className="subparagrath">
                    In this game, we aim to teach the students how we defend
                    ourselves against a viral infection. After this conversation
                    the students play target shooting. The target was a
                    cardboard virus, and the arrow was a plush antibody. The
                    students spotted the virus epitopes with the antibody, and
                    in case of targeting an epitope, the antibody stuck together
                    with a velcro attached to them. Students learnt how viruses
                    are neutralized, experiencing firsthand how the immune
                    system defends us from invaders.
                  </p>
                  <p className="ancor__education">
                    Please click the links below to download the handbook in the
                    language version you need:{" "}
                    <a
                      href="https://static.igem.wiki/teams/5813/educacional/anticorpo-ao-antigeno.pdf"
                      target="_blank"
                      className="subtitle"
                    >
                      [Portuguese]
                    </a>{" "}
                    <a
                      href="https://static.igem.wiki/teams/5813/educacional/antibody-vs-antigen.pdf"
                      target="_blank"
                      className="subtitle"
                    >
                      [English]
                    </a>
                  </p>
                </Accordion>
                <Accordion title="BioSyn Drawing">
                  <p className="subparagrath">
                    With the aim to reinforce what they had learned, children
                    were encouraged to explore their artistic side by coloring
                    images related to synthetic biology and dengue. They took
                    these drawings back home, helping to spark conversations
                    with their families and extend the discussion beyond the
                    classroom.
                  </p>
                  <img
                    src="https://static.igem.wiki/teams/5813/educacional/desenhobio.svg"
                    alt="desenho"
                    className="palestra__image"
                  />
                  <a
                    href="https://static.igem.wiki/teams/5813/educacional/desenho-educacional-20250405-213336-0000.pdf"
                    target="_blank"
                    className="subtitle"
                  >
                    Please click the links below to download the design: [click
                    here]
                  </a>
                </Accordion>
                <ul className="subtitle">Impact of our activities</ul>
                <p className="subparagrath">
                  In this school, we reached 112 children from 10 to 15 years
                  old. We measured the impact of our activity by analyzing short
                  questionnaires answered by the students. Almost 97% of
                  children confirmed they think the activities provide important
                  information, and 87% considered the activities easy to
                  understand. They were also able to learn more about
                  arboviruses and how to eat while infected. In this context,
                  when asked “How much did you understand about dengue fever?”
                  on a scale from 0 (did not understand at all) to 5 (understood
                  very well), 63% of the participants rated 5 and 23% rated 4.
                  These results demonstrate that the activity was not only
                  accessible and easy to follow but highly effective in
                  improving participants’ understanding of dengue fever and its
                  implications, ensuring that most of them left with a clear and
                  comprehensive grasp of the topic.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/educacional/graficos-escolamunicipal.svg"
                  alt="grafico"
                  className="palestra__image"
                />
                <p
                  className="subparagrath"
                  style={{
                    marginTop: "20px",
                    marginBottom: "20px",
                    fontWeight: "bold",
                  }}
                >
                  The children were very kind, and between goodbye hugs we
                  received some feedback notes that are exemplified here:
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/educacional/feedback1.svg"
                  alt="feedback1"
                  className="palestra__image"
                />
                <img
                  src="https://static.igem.wiki/teams/5813/educacional/feedback2.svg"
                  alt="feedback2"
                  className="palestra__image"
                />
                <ul className="subtitle" id="Nutrition_Talk">
                  <li>Nutrition Talk - Espaço Ciência Viva</li>
                </ul>
                <img
                  src="https://static.igem.wiki/teams/5813/educacional/cienciaviva.svg"
                  alt="cienciaviva"
                  className="palestra__image"
                  style={{
                    marginBottom: "15px" /* Valor para o espaçamento abaixo */,
                  }}
                />
                <p className="subparagrath">
                  On May 31st, we went to Espaço Ciência Viva (ECV), an
                  interactive science center open to the public of all ages,
                  transforming science into something accessible. This year, the
                  theme was Health and Biotechnology, and during the event we
                  presented the Memory Game - Dengue and Nutrition. We designed
                  this activity to make learning easier and more engaging,
                  showing in a playful way how proper nutrition can support the
                  recovery of patients with dengue.
                </p>
                <p className="subparagrath">
                  The game encouraged participants to match the symptoms of the
                  disease with the recommended foods for each case, turning
                  complex information into a hands-on experience Children
                  quickly connected with the activity, while adults found it
                  more challenging. In this context, an elderly woman even
                  struggled to follow the rules, which we believe was due to a
                  lack of familiarity with memory games. This contrast
                  highlighted how playfulness can be a powerful tool in
                  education, especially for younger audiences.
                </p>
                <p className="subparagrath">
                  From the feedback we received, we also realized that the cards
                  contained too much text, which sometimes distracted from the
                  main goal. To improve the educational value, we simplified the
                  design and reduced the amount of text, making the game more
                  intuitive and truly playful. The result was a moment of
                  discovery and intergenerational interaction, reinforcing that
                  science can be created for everyone and with everyone.
                </p>
                <p className="ancor__education">
                  Please click the links below to download the handbook in the
                  language version you need:{" "}
                  <a
                    href="https://static.igem.wiki/teams/5813/educacional/jogo-da-memoria.pdf"
                    target="_blank"
                    className="subtitle"
                  >
                    [Portuguese]
                  </a>{" "}
                  <a
                    href="https://static.igem.wiki/teams/5813/educacional/memory-game.pdf"
                    target="_blank"
                    className="subtitle"
                  >
                    [English]
                  </a>
                </p>
              </div>
            </section>
            <section className="education__section">
              <h2 className="spreading__container__text" id="youth">
                2. Youth and University Students
              </h2>
              <p className="subparagrath">
                For youth and university students, some concepts of biology and
                genetics are already well established. However, we noticed that
                synthetic biology is still not widely known at our university,
                nor are bioinformatics and molecular biology techniques. To
                address this gap, we dedicated ourselves to organizing
                comprehensive courses aimed at training young people to work in
                this field while also promoting the iGEM competition and
                synthetic biology in our region. In addition, all events were
                amplified through social media outreach, allowing our message to
                reach an even broader audience.
              </p>
              <h4 className="title__cascade">What did we do?</h4>
              <ul className="subtitle" id="Synthetic_Biology_Course">
                <li>Synthetic Biology Course - IBQM/UFRJ Summer Program</li>
              </ul>
              <p className="subparagrath">
                From February 18th to 21st, during two weeks at the Summer
                Course of the Institute of Medical Biochemistry (IBQM/UFRJ), we
                offered an immersive synthetic biology short course for 8
                students, designed to combine theory and practice at every stage
                of learning. We also wrote a protocol guide that can be used by
                iGEMers. Participants followed the complete process of protein
                production in bacteria: from plasmid design using benchling
                tools, to enzymatic digestion, electrophoresis for confirmation,
                expression in E. coli, and GFP purification.
              </p>
              <img
                src="https://static.igem.wiki/teams/5813/educacional/lab.svg"
                alt="palestra"
                className="palestra__image"
              />
              <p className="subparagrath">
                In addition, throughout these two weeks, they developed a mini
                iGEM-style project, where they had to propose solutions to a
                local problem with global impact. The students presented two
                projects: Nanoradix, which explores the use of nanobodies as a
                therapeutic strategy for androgenetic alopecia, and SynTool,
                which engineers yeast capable of performing enzymatic hydrolysis
                of sugarcane bagasse for bioethanol production. They presented
                their ideas at the end of the event for an audience of more than
                90 people. Finally, they integrated science and creativity by
                exploring the connection between synthetic biology and art,
                producing unique works with GFP-transformed bacteria. This
                hands-on and interdisciplinary approach promoted active
                learning, engagement, and a deeper understanding of complex
                biotechnology.
              </p>
              <img
                src="https://static.igem.wiki/teams/5813/educacional/bioarte.svg"
                alt="palestra"
                className="palestra__image"
              />
              <p className="ancor__education">
                Please click the links below to download the handbook in the
                language version you need:{" "}
                <a
                  href="https://static.igem.wiki/teams/5813/educacional/apostila-curso-de-ver-o-2025-portugu-s.pdf "
                  target="_blank"
                  className="subtitle"
                >
                  [Portuguese]
                </a>{" "}
                <a
                  href="https://static.igem.wiki/teams/5813/educacional/apostila-curso-de-ver-o-ingl-s.pdf"
                  target="_blank"
                  className="subtitle"
                >
                  [English]
                </a>
                <p
                  className="text_cascade"
                  style={{
                    marginTop: "20px",
                    marginBottom: "20px",
                    fontWeight: "bold",
                  }}
                >
                  We had amazing students, and everyone asked us to offer the
                  course again. Check out some of the feedback we received.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/educacional/feedback3.svg"
                  alt="cienciaviva"
                  className="palestra__image"
                  style={{
                    marginBottom: "15px" /* Valor para o espaçamento abaixo */,
                  }}
                />
              </p>
              <ul className="subtitle" id="Presentation_at">
                <li>Presentation at Biomedicine Week</li>
              </ul>
              <p className="subparagrath">
                During UFRJ Biomedicine Week, on July 28th, we had the
                opportunity to introduce synthetic biology to around 200 people.
                The chosen theme, “Careers of the Future: The Biomedical
                Scientist in Synthetic Biology,” encouraged reflection on how
                this emerging field opens new professional and scientific
                opportunities for biomedical students.
              </p>
              <p className="subparagrath">
                Throughout the presentation, we clearly and accessibly explained
                what synthetic biology is, its main potential applications, and
                how a biomedical scientist can engage in this field. This moment
                was particularly important because it directly connected with
                the students’ education, showing that synthetic biology is not
                just a distant concept, but a reality that is already
                transforming the healthcare job market.
              </p>
              <h4 className="title__cascade">What did we do?</h4>
              <img
                src="https://static.igem.wiki/teams/5813/educacional/biomed.svg"
                alt="palestra"
                className="palestra__image"
              />
              <ul className="subtitle" id="Workshop_and">
                <li>Workshop and Presentation at Biotechnology Symposium</li>
              </ul>
              <Accordion title="Workshop">
                <p className="subparagrath">
                  SimpBiotec (UFRJ Biotechnology Symposium) is an annual event
                  that brings together students and researchers from across
                  Brazil to discuss advances in biotechnology over the course of
                  a week. During the 2025 edition on August 13th we conducted a
                  practical short course on digital synthetic biology, in which
                  15 participants learned to design genetic circuits using
                  Benchling and predict protein structures with AlphaFold.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/educacional/simpbiotec-1.svg"
                  alt="palestra__image"
                  className="palestra__image"
                />
                <p className="subparagrath">
                  Before starting the workshop, we applied a short questionnaire
                  to guide us on how to approach the explanations. The same
                  questionnaire was applied again at the end to evaluate whether
                  the content had been properly understood. Although 86.7% of
                  the participants were from Biotechnology, only 6.7% reported
                  knowing what Synthetic Biology is and having previous
                  experience with it. However, 53.3% said they knew the concept
                  but had never worked with SynBio techniques, and 20% reported
                  not knowing what Synthetic Biology was at all.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/educacional/grafico1-simpbiotec.svg"
                  alt="palestra__image"
                  className="palestra__image"
                />
                <p className="subparagrath">
                  We also noticed that many students were not familiar with some
                  basic concepts, such as RBS, restriction sites, and promoters.
                  Therefore, we dedicated the beginning of the course to
                  introducing these concepts and providing a deeper explanation
                  of Synthetic Biology. As a result, we observed a knowledge
                  increase of 73% regarding RBS, 40.03% regarding restriction
                  sites, and 33.33% regarding promoters.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/educacional/grafico2-simpbiotec.svg"
                  alt="palestra__image"
                  className="palestra__image"
                />
                <p className="subparagrath">
                  During the practical session, we introduced the participants
                  to Benchling, a digital platform for molecular biology design
                  and data management. Before the workshop, 86.7% of the
                  students reported not knowing Benchling, while only 13.3% had
                  prior familiarity with the tool.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/educacional/grafico3-simpbiotec.svg"
                  alt="palestra__image"
                  className="palestra__image"
                />
                <p className="subparagrath">
                  After the activity, we asked the students to rate their
                  understanding of Benchling on a scale from 1 to 5. The
                  majority of responses were 4 and 5, showing that most
                  participants left the session with a strong understanding of
                  how to use the platform.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/educacional/grafico4-simpbiotec.svg"
                  alt="palestra__image"
                  className="palestra__image"
                />
                <p className="subparagrath">
                  In addition, we presented the concept of protein structure
                  prediction using AlphaFold. At the end of the activity, 100%
                  of the students affirmed that they understood how the
                  prediction process works, highlighting the effectiveness of
                  the practical approach in consolidating this knowledge.
                </p>
              </Accordion>
              <Accordion title="Presentation">
                <p className="subparagrath">
                  At the same event, we delivered the talk “From Emerging
                  Viruses to Synthetic Biology – Innovations at the Frontiers of
                  Virology.” We discussed how climate change has increased the
                  spread of arboviruses such as dengue, Zika, and chikungunya,
                  and showcased how our project applies synthetic biology to
                  propose innovative solutions for diagnosis, prevention, and
                  monitoring. During this presentation, we were able to reach
                  over 150 people.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/educacional/palestravirus.svg"
                  alt="palestra__image"
                  className="palestra__image"
                />
              </Accordion>
            </section>
          </div>
          <ul className="subtitle" id="cbbs">
            <li>
              Contribution to the Brazilian Synthetic Biology Olympiad (OBBS)
            </li>
          </ul>
          <p className="subparagrath">
            As part of our commitment to expanding synthetic biology education
            to younger students, we contributed three questions to the second
            phase of the Brazilian Synthetic Biology Olympiad (OBBS). This
            national competition is open to all elementary and high school
            students enrolled in public or private schools nationwide, providing
            an exceptional opportunity to introduce synthetic biology concepts
            to the next generation of scientists. This year, the OBBS broke all
            previous records with an impressive 10,000 student registrations in
            the competition. It was an honor to contribute to this historic
            edition and help shape the educational experience of thousands of
            students across the country.
          </p>
          <p className="subparagrath">
            Since the second phase of the competition is scheduled for October
            6th and 13th, 2025, we cannot make our questions available here on
            the wiki. However, you can visit their official website to access
            questions from previous editions if you wish to incorporate them
            into your iGEM project:{" "}
            <a
              className="subtitle"
              href="https://olimpiadadebiologiasintetica.org/"
            >
              click here
            </a>
          </p>
          <h2
            className="spreading__container__text"
            id="Communit_and_General_Public"
          >
            3. Community and General Public
          </h2>
          <p className="subparagrath">
            Our commitment to community engagement goes beyond the laboratory.
            We believe that science should be accessible, inclusive, and capable
            of transforming everyday life. With this in mind, we developed
            interactive activities, educational materials, and outreach
            strategies designed to make synthetic biology and public health
            concepts understandable to people of all ages and backgrounds.
          </p>{" "}
          <h4 className="title__cascade">What did we do?</h4>
          <ul className="subtitle" id="DiagSyn">
            <li>
              DiagSyn – Arboviruses Brazil (Pandemic version at Rio Innovation
              Week)– Interactive Activity to Teach Arboviruses and Epidemics
            </li>
          </ul>
          <p className="subparagrath">
            In this game, we turned learning into an experience. Inspired by the
            game Pandemic, we created a playful activity to teach about
            arboviruses and epidemics, allowing participants to understand
            disease spread, containment strategies, and the importance of rapid
            diagnosis.
          </p>{" "}
          <p className="subparagrath">
            During Rio Innovation Week, on August 12th, the world’s largest
            technology and innovation conference, the game engaged a diverse
            audience, promoting critical thinking, collaboration, and active
            learning in a fun and memorable way. By combining science and play,
            DiagSyn - Arboviruses Brazil makes complex concepts accessible,
            reinforcing our commitment to science education and public health
            awareness. This game is available for all present and future
            iGEMers.
          </p>{" "}
          <img
            src="https://static.igem.wiki/teams/5813/educacional/diagsynjogo.svg"
            alt="palestra"
            className="palestra__image"
          />
          <div className="button_container_education">
            <a
              href="https://static.igem.wiki/teams/5813/educacional/en-jogo-diagsyn-regras-1-compressed.pdf"
              target="_blank"
              className="center_ancor"
            >
              <img
                src="https://static.igem.wiki/teams/5813/educacional/hand-book.webp"
                alt="handbook"
                className="button__image_book"
              />
            </a>
          </div>
          <p className="ancor__education">
            Please click the links below to download our handbook in the
            language version you need:{" "}
            <a
              href="https://static.igem.wiki/teams/5813/educacional/pt-jogo-diagsyn-regras-1-compressed.pdf"
              className="subtitle"
            >
              [Portuguese]
            </a>{" "}
            <a
              href="https://static.igem.wiki/teams/5813/educacional/en-jogo-diagsyn-regras-1-compressed.pdf"
              target="_blank"
              className="subtitle"
            >
              [English]
            </a>
          </p>
          <p className="ancor__education">
            Please click the links below to download our cards in the language
            version you need:{" "}
            <a
              href="https://static.igem.wiki/teams/5813/educacional/cartas-diagsyn-pt.pdf"
              className="subtitle"
            >
              [Portuguese]
            </a>{" "}
            <a
              href="https://static.igem.wiki/teams/5813/educacional/cartas-jogo-en.pdf"
              target="_blank"
              className="subtitle"
            >
              [English]
            </a>
          </p>
          <p className="ancor__education">
            Please click the links below to download our board:{" "}
            <a
              href="https://static.igem.wiki/teams/5813/educacional/tabuleiro-final-do-jogo.pdf"
              className="subtitle"
            >
              [Click here]
            </a>{" "}
          </p>
          <ul className="subtitle">
            <li id="recipe-book">Recipe Book Distribution</li>
          </ul>
          <p className="subparagrath">
            Intending to bring science and health closer to people’s daily
            lives, we reached the Nutrition Department of our University for
            advice. Together with Prof. Denise Bouts, a renowned nutrition
            teacher and scientist, we developed a recipe book featuring foods
            that help alleviate dengue symptoms. Each recipe was carefully
            selected based on nutritional guidelines and scientific literature,
            aiming to support patients in their recovery. In this book, each of
            the ingredients was selected based on their properties and explained
            throughout the book.
          </p>{" "}
          <p className="subparagrath">
            To expand its reach, we planned the distribution of flyers with QR
            codes placed in front of the Clementino Fraga Filho University
            Hospital. In addition to promoting the recipe book on our social
            media channels, making the material accessible to families,
            patients, and the wider community.
          </p>{" "}
          <img
            src="https://static.igem.wiki/teams/5813/educacional/project-description-20251003-174834-0000.svg"
            alt="palestra"
            className="palestra__image"
          />
          <p className="subparagrath">
            This initiative reflects our goal of transforming scientific
            knowledge into something practical, useful, and inclusive, extending
            beyond the university walls and directly impacting people’s lives.
          </p>{" "}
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
          <p className="ancor__education">
            Please click the links below to download our cookbook in the
            language version you need:{" "}
            <a
              href="https://static.igem.wiki/teams/5813/educacional/livro-de-receitas-igem-2025-pt-4-compressed.pdf"
              className="subtitle"
            >
              [Portuguese]
            </a>{" "}
            <a
              href="https://static.igem.wiki/teams/5813/educacional/recipe-book-igem-2025-3-compressed.pdf"
              target="_blank"
              className="subtitle"
            >
              [English]
            </a>
          </p>
          <ul className="subtitle" id="social_media">
            <li>Social Media</li>
          </ul>
          <p className="subparagrath">
            Through our digital platforms, we continuously promote scientific
            outreach, expanding the reach of our activities and making content
            accessible to a wide audience. By sharing updates, highlights, and
            educational materials from our events, we engage the community,
            foster curiosity, and bring science closer to people’s daily lives.
          </p>{" "}
          <p className="subparagrath">
            Our main platform is Instagram, where we currently have 1,875
            followers. In August alone, our posts reached nearly 13,000 views,
            with 51.2% coming from non-followers. These numbers demonstrate that
            our outreach efforts go beyond the boundaries of our laboratory,
            extending our impact to a broader audience.
          </p>{" "}
          <img
            src="https://static.igem.wiki/teams/5813/educacional/graficos-redes-sociais.svg "
            alt="palestra"
            className="palestra__image"
          />
          <h2
            className="spreading__container__text"
            id="Scientific-and-professional-events"
          >
            4. Scientific and Professional events
          </h2>
          <ul className="subtitle" id="sp">
            <li>Presentation at Brazilian Congress of Synthetic Biology</li>
          </ul>
          <p className="subparagrath">
            The CBBS (Brazilian Congress of Synthetic Biology) is the main
            scientific event in Brazil dedicated to synthetic biology, bringing
            together students, researchers, and professionals in the field. On
            July 30th, we participated by presenting a scientific poster on the
            DiagSyn project, showcasing our diagnostic platform for arboviruses.
            This activity allowed us to exchange experiences with experts,
            receive technical feedback, and strengthen our integration with the
            national academic community.
          </p>{" "}
          <img
            src="https://static.igem.wiki/teams/5813/educacional/cbbs.svg "
            alt="palestra"
            className="palestra__image"
          />
          <ul className="subtitle" id="riw_">
            <li>Rio Innovation Week (RIW)</li>
          </ul>
          <p className="subparagrath">
            Rio Innovation Week (RIW) is one of the largest innovation and
            technology events in Latin America, connecting startups, companies,
            universities, and investors. During the 2025 edition, we had the
            opportunity to deliver a pitch about the DiagSyn project,
            highlighting how synthetic biology can be applied to develop rapid
            diagnostic solutions for arboviruses. This participation took our
            work beyond academia, engaging entrepreneurs, industry
            professionals, and the wider society. As a result our project was
            published at iG scientific news,{" "}
            <a
              href="https://saude.ig.com.br/2025-08-20/ufrj-desenvolve-teste-inovador-para-diagnostico-de-dengue.html"
              target="_blank"
              rel="noopener noreferrer"
              className="subtitle"
            >
              (LINK)
            </a>{" "}
            featured on a radio program, and a biomedical startup, Detechta,
            reached out to us with interest in commercializing our DiagSyn kit.
            Check our Human Practices{" "}
            <a
              href="https://2025.igem.wiki/rio-ufrj-brazil/human-practices"
              target="_blank"
              rel="noopener noreferrer"
              className="subtitle"
            >
              (LINK)
            </a>{" "}
            page for more information.
          </p>
          <img
            src="https://static.igem.wiki/teams/5813/educacional/riw.svg"
            alt="palestra"
            className="palestra__image"
          />
        </article>
        <aside className="sidebar">
          <ul>
            <a href="#ourgoal" className="sumario">
              Our Goal
            </a>

            <div>
              <a href="#children" className="principal">
                1. Children
              </a>
              <ul className="sumario-subitem">
                <li>
                  <a href="#Biology_Workshop" className="sumario">
                    Biology Workshop
                  </a>
                </li>
              </ul>
              <ul className="sumario-subitem">
                <li>
                  <a href="#Nutrition_Talk" className="sumario">
                    Nutrition Talk
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <a href="#youth" className="sumario">
                2. Youth and University Students
              </a>
              <ul className="sumario-subitem">
                <li>
                  <a href="#Synthetic_Biology_Course" className="sumario">
                    Synthetic Biology Course
                  </a>
                </li>
              </ul>
              <ul className="sumario-subitem">
                <li>
                  <a href="#Presentation_at" className="sumario">
                    Presentation
                  </a>
                </li>
              </ul>
              <ul className="sumario-subitem">
                <li>
                  <a href="#Workshop_and" className="sumario">
                    Workshop
                  </a>
                </li>
              </ul>
              <ul className="sumario-subitem">
                <li>
                  <a href="#cbbs" className="sumario">
                    Brazilian Synthetic Biology Olympiad
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <a href="#Communit_and_General_Public" className="sumario">
                3. Community and General Public
              </a>
              <ul className="sumario-subitem">
                <li>
                  <a href="#DiagSyn" className="sumario">
                    DiagSyn - Interactive Activity
                  </a>
                </li>
              </ul>
              <ul className="sumario-subitem">
                <li>
                  <a href="#recipe-book" className="sumario">
                    Recipe Book
                  </a>
                </li>
              </ul>
              <ul className="sumario-subitem">
                <li>
                  <a href="#social_media" className="sumario">
                    Social Media
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <a href="#Scientific-and-professional-events" className="sumario">
                4. Scientific and professional events
              </a>
              <ul className="sumario-subitem">
                <li>
                  <a href="#sp" className="sumario">
                    Brazilian Congress of Synthetic Biology
                  </a>
                </li>
              </ul>
              <ul className="sumario-subitem">
                <li>
                  <a href="#riw_" className="sumario">
                    Rio Innovation Week
                  </a>
                </li>
              </ul>
            </div>
          </ul>
        </aside>
      </section>
      <div className="liners"></div>
    </>
  );
}
