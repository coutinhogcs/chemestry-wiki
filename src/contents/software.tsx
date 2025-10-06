export function Software() {
  return (
    <>
      <div className="software_banner_container">
        <img
          src="https://static.igem.wiki/teams/5813/software/software-1.webp"
          alt="software banner"
          className="software_banner"
        />
      </div>
      <section className="content__grid">
        <article className="content">
          <div className="image__tag">
            <h1 className="spreading__container__text" id="overview">
              Overview
            </h1>
            <p className="subparagrath">
              The goal of this software is to aid in the selection of epitopes
              to optimize their choice for protein assembly to diagnose viral
              diseases. It estimates which epitopes are the best ones and how
              antigenic the created multi-epitope protein is, taking into
              account the individual antigenic quality of the individual
              epitopes, their propensity for exposure, and the size of each
              epitope. The software calculates the antigenicity of single
              epitopes and of multiepitope proteins using data available as the
              VaxiJen score, GRAVY index, and epitope length data, rather than a
              Kd value for epitope-antibody binding, which is difficult to
              measure experimentally. These data, used as parameters, are easily
              calculated. In addition to their ease of acquisition, these
              parameters were employed to predict the antigenicity of epitopes
              and multi-epitope proteins because:
            </p>
            <ul
              style={{
                color: "#1F7559",
                fontWeight: "500",
                fontSize: "1.2rem",
                textAlign: "justify",
                fontFamily: "var(--first-family)",
              }}
            >
              <li>
                <p>
                  <strong>The GRAVY</strong> index (Grand Average of Hydropathy)
                  of an epitope is calculated based on its hydrophobic and
                  hydrophilic residues. Negative values correspond to
                  hydrophilic epitopes, which are of particular interest in this
                  context, as they tend to be more exposed on the protein
                  surface, making them more accessible for antibody recognition.
                </p>
              </li>
              <li>
                <p>
                  <strong>VaxiJen</strong> is an antigenicity index based on
                  hydropathy; the higher the score, the more antigenic the
                  epitope is likely to be. It is a predictive tool that
                  estimates whether a protein sequence is likely to be
                  antigenic, i.e., capable of eliciting an immune response.
                </p>
              </li>
              <li>
                <p>
                  <strong>The number of amino acids</strong> in the epitope is
                  also relevant, as the sequence length directly influences
                  conformational stability and binding affinity to immune
                  receptors and is directly correlated to the chance of being
                  recognized by an antibody.
                </p>
              </li>
            </ul>
            <p className="subparagrath">
              To calculate the antigenicity weight, these three characteristics
              are given an equal weight. To do so, the negative Gravy values
              (hydrophilic proteins) are converted to a positive number. We
              observed that the number of amino acids will be predominant, as
              these values vary from 6-25. All values are then first normalized
              between values 1 and 2. Then the antigenicity weight is calculated
              as follows.
            </p>
          </div>
          <div className="image__tag">
            <h1 className="spreading__container__text" id="how-it-works">How it works</h1>
            <p className="subparagrath">
              {" "}
              The software first performs the exponential of Gravy, transforming
              it into a non-linear penalty/reward factor. Then it normalizes all
              epitope data values (Gravy, VaxiJen and length) between values 1
              and 2, avoiding null or negative values, and ensuring that all
              factors increase the final weight, but within well-defined limits,
              and have the same impact on the result, being on a comparable
              scale. The antigenicity weight of each epitope is then calculated
              by multiplying the values. This allows the final weight of each
              epitope to be high only if all three criteria are high, and
              drastically reduced if any of the factors is low.
            </p>
            <img
              src="https://static.igem.wiki/teams/5813/software/imagem-2025-10-03-164158826.webp"
              alt="equacao"
              className="equacao_software_1"
            />
            <p className="subparagrath">
              <strong>Wi</strong>, represents the immunogenic potential of the
              epitope.
            </p>
            <p className="subparagrath">
              To calculate the immunogenic potential of each multiepitope
              protein, the total weight of protein is calculated by the sum of
              the weights of the individual epitopes associated with it and then
              dividing this sum by the number of epitopes. This allows proteins
              to be ranked based on the set of epitopes they carry.
            </p>
            <p className="subparagrath">
              Finally, the individual epitopes and the multiepitope proteins are
              ranked by their Weight. To run the program you have to make a
              table with the following values, to enter data into the program:
            </p>
          </div>
          <div className="image__tag">
          <img src="https://static.igem.wiki/teams/5813/software/software-2.webp" alt="equacao" className="equacao_software_1" />
          </div>
          <h1 className="spreading__container__text" id="how-to-install-and-run-step-by-step">
            How to install and run (step by step)
          </h1>
          <ul className="subparagrath">
            <li>
              To use the software, simply access the Google Colab online
              platform.
            </li>
            <li>After that, place the code in a code cell.</li>
          </ul>
          <div className="image__tag"><img src="https://static.igem.wiki/teams/5813/software/software-3.webp" alt="equacao" className="equacao_software_1" /></div>
          <ul className="subparagrath">
            <li>
              Then, enter your epitope data and assemble your proteins with the
              chosen epitopes.
            </li>
          </ul>
          <div className="image__tag"><img src="https://static.igem.wiki/teams/5813/software/software-4.webp" alt="equacao" className="equacao_software_1" /></div>
          <ul className="subparagrath">
            <li>Finally, run the code by pressing the button shown below.</li>
            <li>
              You will then have the calculated weight of your epitopes and
              multi-epitope proteins, and a CSV file will be generated.
            </li>
            <li>
              To rank the epitopes by group, define each epitope group and
              perform the steps "get separate tables," "show the rankings," and
              "save as CSV" for each group.
            </li>
          </ul>
          <div className="image__tag">
            <img src="https://static.igem.wiki/teams/5813/software/software-5.webp" alt="equacao" className="play_image" />
          </div>
          <ul className="subparagrath">
            <li>Run the code.</li>
            <li>
              Proteins will also be classified and, in addition to the CSV files
              generated by executing the code, the rankings of epitopes by group
              and proteins will appear on the platform itself.
            </li>
          </ul>
          <div className="image__tag"><img src="https://static.igem.wiki/teams/5813/software/software-6.webp" alt="equacao" className="equacao_software_1" /></div>
          <p className="subparagrath">
            Now you are ready to calculate the antigenicity score of your
            epitopes and of your multiepitope protein.
          </p>
          <p className="subparagrath">
            Access our code: <a href="https://gitlab.igem.org/2025/software-tools/rio-ufrj-brazil" target="_blank" rel="noopener noreferrer" className="text_ancor"> https://gitlab.igem.org/2025/software-tools/rio-ufrj-brazil</a>
          </p>
        </article>
        {/* Menu lateral */}
        <aside className="sidebar">
          <ul>
            <li>
              <a href="#overview" className="sumario">
                Overview
              </a>
            </li>
            <li>
              <a href="#how-it-works" className="sumario">
                How it works
              </a>
            </li>
            <li>
              <a
                href="#how-to-install-and-run-step-by-step" 
                className="sumario"
              >
                How to install and run (step by step)
              </a>
            </li>
          </ul>
        </aside>
      </section>
      <div className="liners"></div>
    </>
  );
}
