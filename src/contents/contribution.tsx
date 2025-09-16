export function Contribution() {
  return (
    <div className="contribution__container">
      <section className="contribution__banner__container">
        <img src="https://static.igem.wiki/teams/5813/contribution/contribuition-banner.webp" alt="contribution banner" />
      </section>
      <section>
        <div className="image__tag">
          <h1 className="spreading__container__text">OverView</h1>
        <p className="subparagrath">Our project was possible thanks to the support of researchers and iGEM teams who laid the groundwork before us. Their contributions, openly shared with the community, provided the foundation we could build upon. We believe that when resources and knowledge are accessible, they inspire collaboration across fields and open the door to significant progress.With this in mind, throughout our iGEM journey we aimed to create something of value for future teams and the broader synthetic biology community. Along the way, we celebrated meaningful achievements and embraced valuable lessons. We hope that what we share here will guide and encourage others in their own projects.</p>
        <p className="subparagrath">Our main contributions range from a software and ready-to-use workflow that streamlines the design and assembly of multiepitope proteins for use in diagnostics or vaccine development,  to educational games and even a cook-book to use during dengue disease.Here are our main contributions:</p>
        </div>
        <div className="image__tag">
          <img src="https://static.igem.wiki/teams/5813/contribution/dry-lab.webp" alt="drylab" className="image__contribution" />
          <h3 className="subtittle">
            Plug & Play Multiepitope Proteins workflow
          </h3>
          <p className="subparagrath">We designed a workflow which turns the design of multiepitope proteins as easy as a LEGO. This workflow helps to choose the most antigenic epitopes based on their identity, length, and hydrophobicity.</p>
          <h3 className="subtittle">Antigenicity software</h3>
          <p className="subparagrath">We designed a software where the total weight of antigens can be measured mathematically based on the epitopes r VaxyGen score, gravy index and length. With these streamline the scattered epitopes can be linked into cohesive multiepitope proteins in a fast and accessible workflow.</p>
          <h3 className="subtittle">Parts</h3>
          <p className="subparagrath">In this project, four new parts were constructed and six previously existing parts were utilized. Below, we provide a list and short description of the newly developed parts that were submitted to the iGetails, please visit the respective pages by entering their code. Our parts have been largely studied, using computational models. From these the ZME multiepitope protein, which was indicated for the best part prize, has also been tested against zika antibodies both computationally and in ELISA experiments. The other parts are ready to use and can be further tested by iGEMEr's who want to design a fast diagnosis for arboviruses in their own countries.</p>

        </div>
        <div className="image__tag">
          <img src="https://static.igem.wiki/teams/5813/contribution/wet-lab.webp" alt="wetlab" className="image__contribution" />
          <h3 className="subtittle">
            Protocols
          </h3>
          <p className="subparagrath">We share our library of standardized protocols which include essential methods, various assays, and other resources to guide and support future iGEMers in their work.</p>
        </div>
        <div className="image__tag">
          <img src="https://static.igem.wiki/teams/5813/contribution/education.webp" alt="education" className="image__contribution" />
          <p className="subparagrath">To align with our commitment to sustainability, we have carefully prepared all of our educational materials for broad public use. This includes scripts, presentations, solutions, and teaching sketches, all designed to be easily accessible and reusable by anyone. By making these resources freely available, we ensure that educators and students alike can benefit from high-quality, open-source content, fostering a more inclusive and widespread impact on education.</p>
          <h3 className="subtittle">Functional DNA</h3>
          <p className="subparagrath">To reinforce the concept of DNA replication, we revisited the topic of nitrogenous bases and designed an activity in which the children acted as real DNA polymerases. They replicated sequences and learned about nitrogenous bases while participating in a dynamic and playful activity full of movement. In our handbook, you can understand better how this activity works.</p>
          <img src="https://static.igem.wiki/teams/5813/contribution/atividade-infantil.webp" alt="atividade infantil" />
           <h3 className="subtittle">Antigen vs Antibody target shooting</h3>
           <p className="subparagrath">In this game, the target was a cardboard virus, and the arrow was a plush antibody. The students spotted the virus epitopes with the antibody and in case of  targeting an epitope the antibody stuck together with a velcro. Students learnt how viruses are neutralized, experiencing firsthand how the immune system defends us from invaders.</p>
          <img src="https://static.igem.wiki/teams/5813/contribution/atividade-escolar-2.webp" alt="atividade infantil 2" />
          <h3 className="subtittle">Memory Game: Nutrition and Dengue</h3>
          <p className="subparagrath">
            This game shows how nutrition helps in the recovery from dengue in an educational and fun way. The cards are divided by colors, representing the stages of the disease: febrile, critical, and recovery. In each stage, the foods are associated with their functions in the body. The objective is to form pairs by linking foods to their functions. Thus, the player learns about nutrition while exercising their memory. The game is recommended for children, teenagers, and adults.
          </p>
        </div>
      </section>
      <div className="liners"></div>
    </div>
  );
}
