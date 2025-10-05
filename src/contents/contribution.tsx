import TableContribution from "../components_screens/TableContribution";

export function Contribution() {
  return (
    <>
      <header className="contribution__banner__container">
        <img
          src="https://static.igem.wiki/teams/5813/contribution/contribuition-banner.webp"
          alt="contribution banner"
          className="contribution__banner__container__image"
        />
      </header>
      <section className="content__grid">
        <article className="content">
          <div className="image__tag">
            <h1 className="spreading__container__text" id="overview">
              Overview
            </h1>
            <p className="subparagrath">
              Our project was possible thanks to the support of researchers and
              iGEM teams who laid the groundwork before us. Their contributions,
              openly shared with the community, provided the foundation we could
              build upon. We believe that when resources and knowledge are
              accessible, they inspire collaboration across fields and open the
              door to significant progress.With this in mind, throughout our
              iGEM journey we aimed to create something of value for future
              teams and the broader synthetic biology community. Along the way,
              we celebrated meaningful achievements and embraced valuable
              lessons. We hope that what we share here will guide and encourage
              others in their own projects.
            </p>
            <p className="subparagrath">
              Our main contributions range from a software and ready-to-use
              workflow that streamlines the design and assembly of multiepitope
              proteins for use in diagnostics or vaccine development, to
              educational games and even a RecipeBook to use during dengue
              disease.Here are our main contributions:
            </p>
          </div>
          <div className="image__tag">
            <img
              src="https://static.igem.wiki/teams/5813/contribution/dry-lab.webp"
              alt="drylab"
              className="image__contribution"
              id="drylab"
            />
            <h3 className="subtittle">
              Plug & Play Multiepitope Proteins workflow
            </h3>
            <p className="subparagrath">
              We designed a workflow which turns the design of multiepitope
              proteins as easy as a LEGO. This workflow helps to choose the most
              antigenic epitopes based on their identity, length, and
              hydrophobicity.
            </p>
            <h3 className="subtittle">Antigenicity software</h3>
            <p className="subparagrath">
              We designed a software where the total weight of antigens can be
              measured mathematically based on the epitopes r VaxyGen score,
              gravy index and length. With these streamline the scattered
              epitopes can be linked into cohesive multiepitope proteins in a
              fast and accessible workflow. Check more in our Software page
              <a
                href="https://2025.igem.wiki/rio-ufrj-brazil/Software"
                target="_blank"
                rel="noopener noreferrer"
              >
                (LINK)
              </a>
            </p>
            <h3 className="subtittle">Parts</h3>
            <p className="subparagrath">
              In this project, four new parts were constructed and six
              previously existing parts were utilized. Below, we provide a list
              and short description of the newly developed parts that were
              submitted to the iGetails, please visit the respective pages by
              entering their code. Our parts have been largely studied, using
              computational models. From these the ZME multiepitope protein,
              which was indicated for the best part prize, has also been tested
              against zika antibodies both computationally and in ELISA
              experiments. The other parts are ready to use and can be further
              tested by iGEMEr's who want to design a fast diagnosis for
              arboviruses in their own countries.
            </p>
            <TableContribution />
          </div>
          <div className="image__tag">
            <img
              src="https://static.igem.wiki/teams/5813/contribution/wet-lab.webp"
              alt="wetlab"
              className="image__contribution__wetlab"
              id="wetlab"
            />
            <h3 className="subtittle">Protocols</h3>
            <p className="subparagrath">
              We share our library of standardized protocols which include
              essential methods, various assays, and other resources to guide
              and support future iGEMers in their work.
              <a
                href="https://2025.igem.wiki/rio-ufrj-brazil/Protocols"
                target="_blank"
                rel="noopener noreferrer"
              >
                (Protocols page)
              </a>
            </p>
          </div>
          <div className="image__tag">
            <img
              src="https://static.igem.wiki/teams/5813/contribution/education.webp"
              alt="education"
              className="image__contribution__education"
              id="educational"
            />
            <p className="subparagrath">
              To align with our commitment to sustainability, we have carefully
              prepared all of our educational materials for broad public use.
              This includes scripts, presentations, solutions, and teaching
              sketches, all designed to be easily accessible and reusable by
              anyone. By making these resources freely available, we ensure that
              educators and students alike can benefit from high-quality,
              open-source content, fostering a more inclusive and widespread
              impact on education.
            </p>
            <h3 className="subtittle">Functional DNA</h3>
            <p className="subparagrath">
              To reinforce the concept of DNA replication, we revisited the
              topic of nitrogenous bases and designed an activity in which the
              children acted as real DNA polymerases. They replicated sequences
              and learned about nitrogenous bases while participating in a
              dynamic and playful activity full of movement. In our handbook,
              you can understand better how this activity works.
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
            <img
              src="https://static.igem.wiki/teams/5813/contribution/atividade-infantil.webp"
              alt="atividade infantil"
              className="image__contribution__activit"
            />
            <h3 className="subtittle">Antigen vs Antibody target shooting</h3>
            <p className="subparagrath">
              In this game, the target was a cardboard virus, and the arrow was
              a plush antibody. The students spotted the virus epitopes with the
              antibody and in case of targeting an epitope the antibody stuck
              together with a velcro. Students learnt how viruses are
              neutralized, experiencing firsthand how the immune system defends
              us from invaders.
            </p>

            <img
              src="https://static.igem.wiki/teams/5813/contribution/atividade-escolar-2.webp"
              alt="atividade infantil 2"
              className="image__contribution__activit"
            />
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
            <h3 className="subtittle">Memory Game: Nutrition and Dengue</h3>
            <p className="subparagrath">
              This game shows how nutrition helps in the recovery from dengue in
              an educational and fun way. The cards are divided by colors,
              representing the stages of the disease: febrile, critical, and
              recovery. In each stage, the foods are associated with their
              functions in the body. The objective is to form pairs by linking
              foods to their functions. Thus, the player learns about nutrition
              while exercising their memory. The game is recommended for
              children, teenagers, and adults.
            </p>
            <p className="ancor__education">
              Please click the links below to download the handbook in the
              language version you need:{" "}
              <a
                href="https://static.igem.wiki/teams/5813/educacional/jogo-da-memoria.pdf"
                target="_blank"
                className="ancor__education"
              >
                [Portuguese]
              </a>{" "}
              <a
                href="https://static.igem.wiki/teams/5813/educacional/memory-game.pdf"
                target="_blank"
                className="ancor__education"
              >
                [English]
              </a>
            </p>
            <h3 className="subtittle">RecipeBook: Nourishing through dengue</h3>
          </div>
          <div className="ebook__container">
            <p className="subparagrath">
              Understanding the impact of nutrition on the recovery of patients
              with Dengue, we created a RecipeBook with simple and practical
              recipes for each phase of Dengue. Each one explains the  bioactive
              compounds and nutrients necessary for the proper recovery from the
              disease. In this way, recovery from Dengue can begin in a kitchen
              and be satisfactory for the patient.You can access our recipes at
              the link below.
            </p>
            <img
              src="https://static.igem.wiki/teams/5813/contribution/ebook-osiris-contribuition.webp"
              alt="ebook image"
              className="ebook__image"
            />

            <p className="ancor__education">
              Please click the links below to download our cookbook in the
              language version you need:{" "}
              <a href="https://static.igem.wiki/teams/5813/educacional/livro-de-receitas-igem-2025-pt-4-compressed.pdf">
                [Portuguese]
              </a>{" "}
              <a
                href="https://static.igem.wiki/teams/5813/educacional/recipe-book-igem-2025-3-compressed.pdf"
                target="_blank"
                className="ancor__education"
              >
                [English]
              </a>
            </p>
          </div>

          <div className="image__tag">
            <h3 className="subtittle">Diagsyn game</h3>
            <p className="subparagrath">
              Diagsyn game is a thematic and educational adaptation of the
              classic cooperative board game Pandemic, where players work
              together to correctly diagnose three viral diseases transmitted by
              the Aedes aegypti mosquito: Zika, Dengue, and Chikungunya. Unlike
              the traditional version, the focus here is not on finding cures,
              but on correctly identifying the arboviruses based on molecular
              factors, epidemiological patterns, and character actions, before
              they spread uncontrollably.
            </p>
            <p className="ancor__education">
              Please click the links below to download our handbook in the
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
            <p className="ancor__education">
              Please click the links below to download our cards in the language
              version you need:{" "}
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
            <p className="ancor__education">
              Please click the links below to download our board:{" "}
              <a href="https://static.igem.wiki/teams/5813/educacional/tabuleiro-final-do-jogo.pdf">
                [Click here]
              </a>{" "}
            </p>
          </div>
          <div className="description__contribution__container">
            <img
              src="https://static.igem.wiki/teams/5813/contribution/description-contribution-image.webp"
              alt="description contribution image"
              className="description__contribution__image"
            />
            <p className="description__contribution__text">
              With this game, we can expand knowledge of arboviruses with a
              touch of fun, making synthetic biology reach more people.
            </p>
          </div>

          <div className="image__tag">
            <h3 className="subtittle">
              Summer Scholarship Material for high school and undergraduates
            </h3>
            <p className="subparagrath">
              This material introduces the world of synthetic biology in a
              simple and engaging way for undergraduate students.  It highlights
              plasmids as key tools in genetic engineering and shows how
              bioinformatics supports the design of sequences and experiments. 
              It also includes bench protocols, essential for turning ideas into
              concrete results. The material guides students step by step,
              combining theory, practice, and digital tools. Within the Diagsyn,
              these elements come together to foster creativity in science; more
              than a technical guide, it is an invitation to explore, test, and
              innovate.To access this material, click on the link below
            </p>
            <p className="ancor__education">
              Please click the links below to download the handbook in the
              language version you need:{" "}
              <a
                href="https://static.igem.wiki/teams/5813/educacional/apostila-curso-de-ver-o-2025-portugu-s.pdf "
                target="_blank"
                className="ancor__education"
              >
                [Portuguese]
              </a>{" "}
              <a
                href="https://static.igem.wiki/teams/5813/educacional/apostila-curso-de-ver-o-ingl-s.pdf"
                target="_blank"
                className="ancor__education"
              >
                [English]
              </a>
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
              <a href="#drylab" className="sumario">
                Dry Lab Contribution
              </a>
            </li>
            <li>
              <a href="#wetlab" className="sumario">
                WetLab Contribution
              </a>
            </li>
            <li>
              <a href="#educational" className="sumario">
                Educational
              </a>
            </li>
          </ul>
        </aside>
      </section>
      <div className="liners"></div>
    </>
  );
}
