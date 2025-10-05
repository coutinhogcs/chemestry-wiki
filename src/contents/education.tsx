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
                <h3 className="subtitle__text__educational">
                  . Biology Workshop - Escola Municipal Machado de Assis
                </h3>
                <p className="text__cascade">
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
                <p className="text__cascade">
                  Before each event, we create a dialogue with the teachers. We
                  ask the professors about the childrens background knowledge to
                  have a starting point. We realized that many of them did not
                  have a clear understanding of what a cell is or where DNA is
                  located, and at this age they also knew very little about DNA
                  itself or how dengue is transmitted. With this in mind, we
                  designed an introductory lesson.
                </p>
                <p className="text__cascade">
                  The activity began in a classroom giving the students a simple
                  explanation about DNA, showing how scientists use this
                  knowledge to understand and even modify cells for health
                  benefits. Afterwards, we introduced the topic of dengue,
                  discussed its symptoms, methods of prevention, and the role of
                  science in combating arboviruses.
                </p>
                <p className="text__cascade">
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
                  <p className="text__cascade">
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
                    <a href="https://static.igem.wiki/teams/5813/educacional/dna-funcional-pt.pdf">
                      [Portuguese]
                    </a>{" "}
                    <a
                      href="https://static.igem.wiki/teams/5813/educacional/functional-dna.pdf"
                      target="_blank"
                      className="ancor__education"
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
                  <p className="text__cascade">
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
                      className="ancor__education"
                    >
                      [Portuguese]
                    </a>{" "}
                    <a
                      href="https://static.igem.wiki/teams/5813/educacional/antibody-vs-antigen.pdf"
                      target="_blank"
                      className="ancor__education"
                    >
                      [English]
                    </a>
                  </p>
                </Accordion>
                <Accordion title="BioSyn Drawing">
                  <p className="text__cascade">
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
                    className="ancor__education"
                  >
                    Please click the links below to download the design:: [click
                    here]
                  </a>
                </Accordion>
              </div>
            </section>
            <section className="education__section">
              <h2 className="spreading__container__text" id="youth">
                2. Youth and University Students
              </h2>
              <h3 className="subtitle__text__educational">
                . Synthetic Biology Course - IBQM/UFRJ Summer Program
              </h3>
              <h4 className="title__cascade">What did we do?</h4>
              <img
                src="https://static.igem.wiki/teams/5813/educacional/lab.svg"
                alt="palestra"
                className="palestra__image"
              />
              <p className="text__cascade">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Temporibus voluptatem quaerat fugiat iste? Necessitatibus nobis
                ipsum aspernatur ipsam, repudiandae voluptatibus, dolorum quod
                delectus temporibus, quisquam velit officia labore laborum est?
              </p>
              <img
                src="https://static.igem.wiki/teams/5813/educacional/bioarte.svg"
                alt="palestra"
                className="palestra__image"
              />
              <p className="text__cascade">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Temporibus voluptatem quaerat fugiat iste? Necessitatibus nobis
                ipsum aspernatur ipsam, repudiandae voluptatibus, dolorum quod
                delectus temporibus, quisquam velit officia labore laborum est?
              </p>
              <h3 className="subtitle__text__educational">
                . Presentation at Biomedicine Week (UFRJ)
              </h3>
              <p className="text__cascade">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit
                eius molestiae assumenda debitis sit sequi asperiores incidunt
                eveniet aut consectetur, excepturi voluptate ex quia quis,
                possimus reprehenderit deserunt! Beatae, ad.
              </p>
              <h4 className="title__cascade">What did we do?</h4>
              <img
                src="https://static.igem.wiki/teams/5813/educacional/biomed.svg"
                alt="palestra"
                className="palestra__image"
              />
              <p className="text__cascade">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Temporibus voluptatem quaerat fugiat iste? Necessitatibus nobis
                ipsum aspernatur ipsam, repudiandae voluptatibus, dolorum quod
                delectus temporibus, quisquam velit officia labore laborum est?
              </p>
              <h3 className="subtitle__text__educational">
                . Workshop and Presentation at Biotechnology Symposium (UFRJ)
              </h3>
              <Accordion title="Workshop">
                <p className="text__cascade">
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nisi
                  deserunt dolor voluptatibus. Porro odit nihil animi illum
                  cupiditate, pariatur consequuntur facilis. Expedita ipsa,
                  eveniet quod magnam dolor et officia ipsam?
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/educacional/simpbiotec-1.svg"
                  alt="palestra__image"
                  className="palestra__image"
                />
              </Accordion>
              <Accordion title="Presentation">
                <p className="text__cascade">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Veritatis aut nisi dignissimos quod vel omnis minima ad?
                  Mollitia nihil nulla alias non, dolor voluptate. Veritatis
                  perferendis incidunt alias aperiam expedita!
                </p>
              </Accordion>
            </section>
          </div>
        </article>
        <aside className="sidebar">
          <ul>
            <li>
              <a href="#ourgoal" className="sumario">
                Our Goal
              </a>
            </li>
            <li>
              <a href="#children" className="sumario">
                Children
              </a>
            </li>
            <li>
              <a href="#youth" className="sumario">
                {" "}
                Youth and University Students
              </a>
            </li>
            <li>
              <a href="#current__diagnostic__tests" className="sumario">
                Community and General Public
              </a>
            </li>
            <li>
              <a href="#our__solution" className="sumario">
                Scientific and professional events
              </a>
            </li>
          </ul>
        </aside>
      </section>
      <div className="liners"></div>
    </>
  );
}
