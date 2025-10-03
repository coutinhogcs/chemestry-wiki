import { Accordion } from "../components_screens/accordion";

export function Model() {
  return (
    <>
      <div className="modeling__main__container">
        <header className="modeling__hearder">
          <img src="https://static.igem.wiki/teams/5813/modeling/modeling-banner.webp" alt="modeling banner" className="modeling__banner__hearder" />
        </header>
      </div>
      <section className="content__grid">
        <article className="content">
          <div className="image__tag">
            <h1 className="spreading__container__text" id="overview">Overview</h1>
            <p className="subparagrath">
              The aim of our project is to design a specific diagnostic test for each: Dengue, Zika and Chikungunya, independently without cross-reaction with each other. Inspired by our team which in 2021 designed a kit for diagnosing Dengue based on multiepitope proteins (available at Rio-UFRJ-Brazil iGEM 2021 page), named as DME-BR, provided innovative alternatives for laboratory diagnostics of dengue virus (DENV), because of its high specificity to detect dengue virus specific antibodies in serological tests without cross-reaction with Zika. We learnt that these proteins could be improved for their specificity and selectivity which was crucial for the development of new multi-epitope proteins for detecting antibodies specific for Zika (ZIKV) and chikungunya (CHIKV) viruses. We also developed new Dengue multiepitope proteins with higher sensitivity and selectivity. The currently used diagnostic tests for these diseases have high cross-react between arboviruses, making them nonspecific (see Enterpreneurship Rio-UFRJ-Brazil iGEM 2025 page). The first protein to be designed was ZME, followed by Chikme and then the two DENV proteins.The construction and bioinformatics analysis methodologies were developed based on what was learned and previously used for DME-BR and improved in each DBTL cycle. All of these processes are illustrated in the schematic, which shows the sequence of protein development. Furthermore, the differences between the protocols for each construction of multi-epitope proteins were discussed in Design, Build, Test and Learn (DBTL), available at DBTL LINK. Due to these differences, we obtained, in total,one model of the ZME, three models of the ChikME, two models of the DME and one model of Panflavivirus, which is made of epitopes from DENV and ZIKV.
            </p>
            <img src="https://static.igem.wiki/teams/5813/modeling/esquemas-model-wiki-1.webp" alt="schema" className="schema_image" />
          </div>
          <Accordion title="Background information" >
            <div className="image__tag" id="a">
              <h2 className="subtittle">IMMUNE EPITOPE DATABASE</h2>
              <p className="subparagrath">The Immune Epitope Database (IEDB) software, available at  <strong><em><a href="https://www.iedb.org/" className="text_ancor">https://www.iedb.org/</a></em></strong>, is a resource for searching experimental data on antibodies and T cells performed in humans and other animal species in the context of infectious diseases, allergies, autoimmunity, and transplantation.
                It also allows for epitope prediction and analysis, such as the Epitope Conservancy Analysis tool (available at <strong><em><a href="http://tools.iedb.org/conservancy/" className="text_ancor">http://tools.iedb.org/conservancy/</a></em></strong>), which presents the conservation and identity relationship (level of similarity) between an epitope and a protein sequence provided by the user.
                Another IEDB server tool is the BepiPred (available at <strong><em><a href="https://services.healthtech.dtu.dk/services/BepiPred-2.0/" className="text_ancor">https://services.healthtech.dtu.dk/services/BepiPred-2.0/</a></em></strong>), which forecasts B-cell epitopes from a protein sequence using a Random Forest model trained on epitopes based on crystal structure data</p>
            </div>
            <div className="image__tag">
              <h2 className="subtittle">VAXIJEN</h2>
              <p className="subparagrath">The VaxiJen 2.0 software (available at <strong><em><a href="https://www.ddg-pharmfac.net/vaxijen/VaxiJen/VaxiJen.html" className="text_ancor">https://www.ddg-pharmfac.net/vaxijen/VaxiJen/VaxiJen.html</a></em></strong>) is a resource for antigen prediction that aligns protein physicochemical properties, utilizing auto-cross covariance to convert protein sequences into standardized vectors representing principal amino acid features. This is developed by the proteins of a target organism selected (virus, bacterium or tumor) and a predefined cutoff established by the user. This software is very useful as it does not require previous information of epitopes and their affinity to antibodies.</p>
            </div>
            <div className="image__tag">
              <h2 className="subtittle">EXPASY</h2>
              <h4 className="h4_text">Protparam</h4>
              <p className="subparagrath">The Expasy software ProtParam tool offers the Grand Average of Hydropathy (GRAVY), available at <strong><em><a href="https://web.expasy.org/protparam/" className="text_ancor">https://web.expasy.org/protparam/</a></em></strong>,which is a measure of the hydrophobicity of a peptide or protein. This parameter can be calculated by the sum of hydropathy values of all the amino acids, divided by the number of residues in the sequence. Using this tool, it is possible to also obtain, through the individual amino acid sequences of epitopes or proteins, the de sequências de aminoácidos, como de epítopos individuais e proteínas, the molecular weight (MW), theoretical pI, amino acid composition, atomic composition, extinction coefficient, estimated half-life and instability index and aliphatic index. Protein molecular weight is determined from the additions of average isotopic masses of amino acids and water molecules, measured in Daltons (Da). Besides, the isoelectric point (pI) is estimated from amino acid pK values defined by Bjellqvist et al. through polypeptide migration studies in immobilized pH gradients with urea. Protein stability is predicted using the instability index, which assigns weighted instability values to 400 dipeptides, based on statistical differences observed between stable and unstable proteins. The instability index (II) can be calculated using these weight values by the formula:</p>
              <img src="https://static.igem.wiki/teams/5813/modeling/equacao-1.webp" alt="equacao" className="equacao_image" />
            </div>
            <div className="image__tag">
              <h4 className="h4_text">Protscale</h4>
              <p className="subparagrath">The Expasy software ProtScale tool (available at <strong><em><a href="https://web.expasy.org/protscale/" className="text_ancor">https://web.expasy.org/protscale/</a></em></strong>) computes and displays two-dimensional profiles of protein sequences using amino acid scales, such as hydropathicity or secondary structure parameters. It offers 50 predefined scales, derived mostly from experimental studies. The method applies a sliding window across the sequence, calculating the average scale value at each position to generate the plot.The plot shows the hydropathicity score (y-axis) of each amino acid according to its position in the protein sequence order (x-axis) in 50-amino acid intervals. Furthermore, the tool separates the positions into groups of 10 amino acids each in the table, making it possible to analyze which positions correspond to each epitope.</p>
            </div>

            <div className="image_tag">
              <h1 className="subtittle">ALPHAFOLD</h1>
              <p className="subparagrath">
                The AlphaFold Server is a web service that predicts the 3D structures of proteins, nucleic acids, ligands, ions, and their chemical modifications. It is based on the AlphaFold 3 model, which builds on AlphaFold 2 by generating the 3D structures of multiple molecules, including large biomolecules and small ligands. The software also models chemical modifications that influence cellular function and disease. These predictions are produced using a diffusion-based neural network, which starts from a cloud of randomly placed atoms and gradually refines their positions over multiple steps. AlphaFold 3 interprets sequences and structural contexts, embedding information about physicochemical properties, evolutionary relationships, and stereochemistry. These embeddings guide the diffusion process, allowing the model to naturally converge on accurate molecular structures that capture both local atomic interactions and the overall shape and organization of the molecules.
              </p>
            </div>

            <div className="image_tag">
              <h1 className="subtittle">PYMOL</h1>
              <p className="subparagrath">
                The Pymol is a software used to visualize 3D molecular structures, such as protein, rendering structural data from archives in PDB (Protein Data Bank), mmCIF (as the file from AlphaFold3) and other file formats. Using these archives, Pymol reads the atomic coordinates (x, y and z) to generate graphical representations, which contains evidenced molecular structure characteristics. For example, Pymol generates surfaces, bonds and atoms from these proteins, represented by geometric forms (such as triangles and cylinders). Parts of the protein sequence may be evidenced by different colours in Pymol, which, in our project, is used to analyse the different epitope secondary structure.
              </p>
            </div>
            <div className="image_tag">
              <h1 className="subtittle">
                RAMACHANDRAN
              </h1>
              <p className="subparagrath">
                The MolProbity software (available at https://molprobity.biochem.duke.edu/) presents the Ramachandran plot, containing the possible torsion angles of a protein's main chain (backbone), both ϕ (phi), which is the torsion angle around the N–Cα bond, and ψ (psi), which corresponds to the torsion angle around the Cα–C bond. The Ramachandran plot consists of a diagram that plots ϕ on the x-axis and ψ on the y-axis, indicating which combinations of these angles are energetically permitted (or prohibited) due to steric collisions between atoms. From this, it is possible to validate the protein's tertiary structure, as it demonstrates which conformations are considered stable, highlighting the percentage of residues in permitted and favorable regions. For proteins to be considered stable, the percentage of residues in favorable regions must be greater than 99, as indicated in ***CITAR FONTE***
              </p>
            </div>
          </Accordion>
        </article>
        {/* Menu lateral */}
        <aside className="sidebar">
          <ul>
            <li><a href="#overview" className="sumario">Overview</a></li>
            <li><a href="#a" className="sumario">Modeling</a></li>
            <li><a href="#b" className="sumario">Wet Lab Material</a></li>
            <li><a href="#c" className="sumario">Dry Lab Material</a></li>
            <li><a href="#d" className="sumario">Educational Material</a></li>
            <li><a href="#d" className="sumario">CookBook</a></li>
            <li><a href="#d" className="sumario">DiagSyn Game</a></li>
          </ul>
        </aside>


      </section>
      <div className="liners"></div>
    </>
  );
}
