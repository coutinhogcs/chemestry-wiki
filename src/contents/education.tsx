import { Accordion } from "../components_screens/accordion";

export function Education() {
  return (
    <>
      <header className="header__education__container">
        <img src="https://static.igem.wiki/teams/5813/educacional/capa-educacional-juntas.svg" alt="banner" className="education__banner" />
      </header>
      <section className="content__grid">
        <article className="content">
          <div className="description_container">
            <div>
              <h1 className="title__education" id="ourgoal">Our goal</h1>
              <p className="paragraph__education">Guided by this conviction, we use scientific education as our main tool to fight arboviruses and bring synthetic biology closer to society. With each workshop, game, or activity, we transform classrooms and public spaces into living laboratories for learning. We included a range of activities, that vary from a Memory Game and a recipe book, that teach about nutrition during a dengue infection,  to the Antigen vs. Antibody activity, that simulates the human body’s defense system. Our initiatives demonstrate that learning science can be fun, inclusive, and transformative. More than just informing, we aim to generate lasting social impact by empowering multipliers who can carry this knowledge beyond our activities.</p>
              <p className="paragraph__education"> Our initiatives were designed to engage different audiences: children, youth, the general community, and professionals in science. Always in a creative, accessible, and transformative way.</p>
            </div>
            <section className="education__section">
              <div>
                <h2 className="spreading__container__text" id="children">1. Children (elementary school)</h2>
                <h3 className="subtitle__text__educational">. Biology Workshop - Escola Municipal José do Patrocínio</h3>
                <p className="text__cascade">Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit eius molestiae assumenda debitis sit sequi asperiores incidunt eveniet aut consectetur, excepturi voluptate ex quia quis, possimus reprehenderit deserunt! Beatae, ad.</p>
                <h4 className="title__cascade">What did we do?</h4>
                <img src="https://static.igem.wiki/teams/5813/educacional/palestradna.svg" alt="palestra" className="palestra__image" />
                <p className="text__cascade">Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus voluptatem quaerat fugiat iste? Necessitatibus nobis ipsum aspernatur ipsam, repudiandae voluptatibus, dolorum quod delectus temporibus, quisquam velit officia labore laborum est?</p>
              </div>
              <div>
                <Accordion title="Functional DNA">
                  <img src="https://static.igem.wiki/teams/5813/educacional/dnafuncional.svg" alt="dna funcional" className="palestra__image" />
                  <p className="text__cascade">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nisi deserunt dolor voluptatibus. Porro odit nihil animi illum cupiditate, pariatur consequuntur facilis. Expedita ipsa, eveniet quod magnam dolor et officia ipsam?</p>
                </Accordion>
                <Accordion title="Antigen vs Antibody target shooting">
                  <p className="text__cascade">Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis aut nisi dignissimos quod vel omnis minima ad? Mollitia nihil nulla alias non, dolor voluptate. Veritatis perferendis incidunt alias aperiam expedita!</p>
                  <img src="https://static.igem.wiki/teams/5813/educacional/antigenoxanticorpo.svg" alt="corpo" className="palestra__image" />
                </Accordion>
                <Accordion title="BioSyn Drawing">
                  <p className="text__cascade">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Numquam, quas. Perferendis nobis autem laboriosam saepe. Error consequuntur quaerat voluptatum sunt magni iure obcaecati, sint eius nam perferendis nostrum voluptas dolore.</p>
                  <img src="https://static.igem.wiki/teams/5813/educacional/desenhobio.svg" alt="desenho" className="palestra__image"/>
                  <a href="https://static.igem.wiki/teams/5813/educacional/desenho-educacional-20250405-213336-0000.pdf" target="_blank" className="ancor__education">Please click the links below to download the handbook in the language version you need: [Portuguese] [English]</a>
                </Accordion>
              </div>
            </section>
            <section className="education__section">
              <h2 className="spreading__container__text" id="youth">2.  Youth and University Students</h2>
              <h3 className="subtitle__text__educational">. Synthetic Biology Course - IBQM/UFRJ Summer Program</h3>
              <h4 className="title__cascade">What did we do?</h4>
              <img src="https://static.igem.wiki/teams/5813/educacional/lab.svg" alt="palestra" className="palestra__image" />
              <p className="text__cascade">Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus voluptatem quaerat fugiat iste? Necessitatibus nobis ipsum aspernatur ipsam, repudiandae voluptatibus, dolorum quod delectus temporibus, quisquam velit officia labore laborum est?</p>
              <img src="https://static.igem.wiki/teams/5813/educacional/bioarte.svg" alt="palestra" className="palestra__image" />
              <p className="text__cascade">Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus voluptatem quaerat fugiat iste? Necessitatibus nobis ipsum aspernatur ipsam, repudiandae voluptatibus, dolorum quod delectus temporibus, quisquam velit officia labore laborum est?</p>
              <h3 className="subtitle__text__educational">. Presentation at Biomedicine Week (UFRJ)</h3>
              <p className="text__cascade">Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit eius molestiae assumenda debitis sit sequi asperiores incidunt eveniet aut consectetur, excepturi voluptate ex quia quis, possimus reprehenderit deserunt! Beatae, ad.</p>
              <h4 className="title__cascade">What did we do?</h4>
              <img src="https://static.igem.wiki/teams/5813/educacional/biomed.svg" alt="palestra" className="palestra__image" />
              <p className="text__cascade">Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus voluptatem quaerat fugiat iste? Necessitatibus nobis ipsum aspernatur ipsam, repudiandae voluptatibus, dolorum quod delectus temporibus, quisquam velit officia labore laborum est?</p>
              <h3 className="subtitle__text__educational">. Workshop and Presentation at Biotechnology Symposium (UFRJ)</h3>
              <Accordion title="Workshop">
                <p className="text__cascade">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nisi deserunt dolor voluptatibus. Porro odit nihil animi illum cupiditate, pariatur consequuntur facilis. Expedita ipsa, eveniet quod magnam dolor et officia ipsam?</p>
                <img src="https://static.igem.wiki/teams/5813/educacional/simpbiotec-1.svg" alt="palestra__image" className="palestra__image" />
              </Accordion>
              <Accordion title="Presentation">
                <p className="text__cascade">Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis aut nisi dignissimos quod vel omnis minima ad? Mollitia nihil nulla alias non, dolor voluptate. Veritatis perferendis incidunt alias aperiam expedita!</p>
              </Accordion>
            </section>
          </div>
        </article>
        <aside className="sidebar">
          <ul>
            <li><a href="#ourgoal" className="sumario">Our Goal</a></li>
            <li><a href="#children" className="sumario">Children</a></li>
            <li><a href="#youth" className="sumario"> Youth and University Students</a></li>
            <li><a href="#current__diagnostic__tests" className="sumario">Community and General Public</a></li>
            <li><a href="#our__solution" className="sumario">Scientific and professional events</a></li>
          </ul>

        </aside>
      </section>
      <div className="liners"></div>
    </>
  );
}
