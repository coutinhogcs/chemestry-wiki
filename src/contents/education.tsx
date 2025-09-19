import { Accordion } from "../components_screens/accordion";

export function Education() {
  return (
    <>
      <header className="header__education__container">
        <img src="https://static.igem.wiki/teams/5813/educacional/capa-educacional-juntas.svg" alt="banner" className="education__banner" />
      </header>
      <section className="education__text__container">
        <h1 className="spreading__container__text">Our goal</h1>
        <p className="spreading__container__paragraph">Guided by this conviction, we use scientific education as our main tool to fight arboviruses and bring synthetic biology closer to society. With each workshop, game, or activity, we transform classrooms and public spaces into living laboratories for learning. We included a range of activities, that vary from a Memory Game and a recipe book, that teach about nutrition during a dengue infection,  to the Antigen vs. Antibody activity, that simulates the human body’s defense system. Our initiatives demonstrate that learning science can be fun, inclusive, and transformative. More than just informing, we aim to generate lasting social impact by empowering multipliers who can carry this knowledge beyond our activities.</p>
        <p className="spreading__container__paragraph"> Our initiatives were designed to engage different audiences: children, youth, the general community, and professionals in science. Always in a creative, accessible, and transformative way.</p>


        <section className="education__section">
          <h2 className="spreading__container__text">1. Children (elementary school)</h2>
          <h3 className="subtitle__text__educational">. Biology Workshop - Escola Municipal José do Patrocínio</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit eius molestiae assumenda debitis sit sequi asperiores incidunt eveniet aut consectetur, excepturi voluptate ex quia quis, possimus reprehenderit deserunt! Beatae, ad.</p>
          <h4>What did we do?</h4>
          <img src="https://static.igem.wiki/teams/5813/educacional/palestradna.svg" alt="palestra" className="palestra__image" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus voluptatem quaerat fugiat iste? Necessitatibus nobis ipsum aspernatur ipsam, repudiandae voluptatibus, dolorum quod delectus temporibus, quisquam velit officia labore laborum est?</p>
          <Accordion title="Functional DNA">
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nisi deserunt dolor voluptatibus. Porro odit nihil animi illum cupiditate, pariatur consequuntur facilis. Expedita ipsa, eveniet quod magnam dolor et officia ipsam?</p>
          </Accordion>
          <Accordion title="Antigen vs Antibody target shooting">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis aut nisi dignissimos quod vel omnis minima ad? Mollitia nihil nulla alias non, dolor voluptate. Veritatis perferendis incidunt alias aperiam expedita!</p>
          </Accordion>
          <Accordion title="BioSyn Drawing">
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Numquam, quas. Perferendis nobis autem laboriosam saepe. Error consequuntur quaerat voluptatum sunt magni iure obcaecati, sint eius nam perferendis nostrum voluptas dolore.</p>
          </Accordion>
        </section>

        <section className="education__section">
          <h2 className="spreading__container__text">2.  Youth and University Students</h2>
          <h3 className="subtitle__text__educational">. Synthetic Biology Course - IBQM/UFRJ Summer Program</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit eius molestiae assumenda debitis sit sequi asperiores incidunt eveniet aut consectetur, excepturi voluptate ex quia quis, possimus reprehenderit deserunt! Beatae, ad.</p>
          <h4>What did we do?</h4>
          <img src="https://static.igem.wiki/teams/5813/educacional/palestradna.svg" alt="palestra" className="palestra__image" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus voluptatem quaerat fugiat iste? Necessitatibus nobis ipsum aspernatur ipsam, repudiandae voluptatibus, dolorum quod delectus temporibus, quisquam velit officia labore laborum est?</p>
          <img src="https://static.igem.wiki/teams/5813/educacional/palestradna.svg" alt="palestra" className="palestra__image" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus voluptatem quaerat fugiat iste? Necessitatibus nobis ipsum aspernatur ipsam, repudiandae voluptatibus, dolorum quod delectus temporibus, quisquam velit officia labore laborum est?</p>
          <h3 className="subtitle__text__educational">. Presentation at Biomedicine Week (UFRJ)</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit eius molestiae assumenda debitis sit sequi asperiores incidunt eveniet aut consectetur, excepturi voluptate ex quia quis, possimus reprehenderit deserunt! Beatae, ad.</p>
          <h4>What did we do?</h4>
          <img src="https://static.igem.wiki/teams/5813/educacional/palestradna.svg" alt="palestra" className="palestra__image" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus voluptatem quaerat fugiat iste? Necessitatibus nobis ipsum aspernatur ipsam, repudiandae voluptatibus, dolorum quod delectus temporibus, quisquam velit officia labore laborum est?</p>
          <h3 className="subtitle__text__educational">. Workshop and Presentation at Biotechnology Symposium (UFRJ)</h3>
          <Accordion title="Workshop">
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nisi deserunt dolor voluptatibus. Porro odit nihil animi illum cupiditate, pariatur consequuntur facilis. Expedita ipsa, eveniet quod magnam dolor et officia ipsam?</p>
          </Accordion>
          <Accordion title="Presentation">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis aut nisi dignissimos quod vel omnis minima ad? Mollitia nihil nulla alias non, dolor voluptate. Veritatis perferendis incidunt alias aperiam expedita!</p>
          </Accordion>
        </section>
      </section>
        <div className="liners"></div>
    </>
  );
}
