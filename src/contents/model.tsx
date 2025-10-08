import { Accordion } from "../components_screens/accordion";

export function Model() {
  return (
    <>
      <div className="modeling__main__container">
        <header className="modeling__hearder">
          <img
            src="https://static.igem.wiki/teams/5813/modeling/modeling-banner.webp"
            alt="modeling banner"
            className="modeling__banner__hearder"
          />
        </header>
      </div>
      <section className="content__grid">
        <article className="content">
          <div className="image__tag">
            <h1 className="spreading__container__text" id="overview">
              Overview
            </h1>
            <p className="subparagrath">
              The aim of our project is to design a specific diagnostic test for
              each: Dengue, Zika and Chikungunya, independently without
              cross-reaction with each other. Inspired by our team which in 2021
              designed a kit for diagnosing Dengue based on multiepitope
              proteins (
              <em>
                <a
                  href="https://2021.igem.org/Team:Rio_UFRJ_Brazil/Model"
                  className="text_ancor"
                >
                  available at Rio-UFRJ-Brazil iGEM 2021 page
                </a>
              </em>
              ), named as DME-BR, provided innovative alternatives for
              laboratory diagnostics of dengue virus (DENV), because of its high
              specificity to detect dengue virus specific antibodies in
              serological tests without cross-reaction with Zika. We learnt that
              these proteins could be improved for their specificity and
              selectivity which was crucial for the development of new
              multi-epitope proteins for detecting antibodies specific for Zika
              (ZIKV) and chikungunya (CHIKV) viruses. We also developed new
              Dengue multiepitope proteins with higher sensitivity and
              selectivity. The currently used diagnostic tests for these
              diseases have high cross-react between arboviruses, making them
              nonspecific (see Enterpreneurship Rio-UFRJ-Brazil iGEM 2025 page).
              The first protein to be designed was ZME, followed by Chikme and
              then the two DENV proteins.The construction and bioinformatics
              analysis methodologies were developed based on what was learned
              and previously used for DME-BR and improved in each DBTL cycle.
              All of these processes are illustrated in the schematic, which
              shows the sequence of protein development. Furthermore, the
              differences between the protocols for each construction of
              multi-epitope proteins were discussed in Design, Build, Test and
              Learn (DBTL), available at{" "}
              <a
                href="/rio-ufrj-brazil/engineering"
                target="_blank"
                style={{
                  color: "var(--secondary-color)",
                  textDecoration: "none",
                }}
              >
                Engineering
              </a>
              . Due to these differences, we obtained, in total,one model of the
              ZME, three models of the ChikME, two models of the DME and one
              model of Panflavivirus, which is made of epitopes from DENV and
              ZIKV.
            </p>
            <img
              src="https://static.igem.wiki/teams/5813/modeling/esquemas-model-wiki.svg"
              alt="schema"
              className="schema_image"
            />
          </div>
          <div id="background-information">
            <Accordion title="Background Information">
              <div className="image__tag" id="a">
                <h2 className="subtittle">IMMUNE EPITOPE DATABASE</h2>
                <p className="subparagrath">
                  The Immune Epitope Database (IEDB) software, available at{" "}
                  <strong>
                    <em>
                      <a href="https://www.iedb.org/" className="text_ancor">
                        https://www.iedb.org/
                      </a>
                    </em>
                  </strong>
                  , is a resource for searching experimental data on antibodies
                  and T cells performed in humans and other animal species in
                  the context of infectious diseases, allergies, autoimmunity,
                  and transplantation. It also allows for epitope prediction and
                  analysis, such as the Epitope Conservancy Analysis tool
                  (available at{" "}
                  <strong>
                    <em>
                      <a
                        href="http://tools.iedb.org/conservancy/"
                        className="text_ancor"
                      >
                        http://tools.iedb.org/conservancy/
                      </a>
                    </em>
                  </strong>
                  ), which presents the conservation and identity relationship
                  (level of similarity) between an epitope and a protein
                  sequence provided by the user. Another IEDB server tool is the
                  BepiPred (available at{" "}
                  <strong>
                    <em>
                      <a
                        href="https://services.healthtech.dtu.dk/services/BepiPred-2.0/"
                        className="text_ancor"
                      >
                        https://services.healthtech.dtu.dk/services/BepiPred-2.0/
                      </a>
                    </em>
                  </strong>
                  ), which forecasts B-cell epitopes from a protein sequence
                  using a Random Forest model trained on epitopes based on
                  crystal structure data
                </p>
              </div>
              <div className="image__tag">
                <h2 className="subtittle">VAXIJEN</h2>
                <p className="subparagrath">
                  The VaxiJen 2.0 software (available at{" "}
                  <strong>
                    <em>
                      <a
                        href="https://www.ddg-pharmfac.net/vaxijen/VaxiJen/VaxiJen.html"
                        className="text_ancor"
                      >
                        https://www.ddg-pharmfac.net/vaxijen/VaxiJen/VaxiJen.html
                      </a>
                    </em>
                  </strong>
                  ) is a resource for antigen prediction that aligns protein
                  physicochemical properties, utilizing auto-cross covariance to
                  convert protein sequences into standardized vectors
                  representing principal amino acid features. This is developed
                  by the proteins of a target organism selected (virus,
                  bacterium or tumor) and a predefined cutoff established by the
                  user. This software is very useful as it does not require
                  previous information of epitopes and their affinity to
                  antibodies.
                </p>
              </div>
              <div className="image__tag">
                <h2 className="subtittle">EXPASY</h2>
                <h4 className="h4_text">Protparam</h4>
                <p className="subparagrath">
                  The Expasy software ProtParam tool offers the Grand Average of
                  Hydropathy (GRAVY), available at{" "}
                  <strong>
                    <em>
                      <a
                        href="https://web.expasy.org/protparam/"
                        className="text_ancor"
                      >
                        https://web.expasy.org/protparam/
                      </a>
                    </em>
                  </strong>
                  ,which is a measure of the hydrophobicity of a peptide or
                  protein. This parameter can be calculated by the sum of
                  hydropathy values of all the amino acids, divided by the
                  number of residues in the sequence. Using this tool, it is
                  possible to also obtain, through the individual amino acid
                  sequences of epitopes or proteins, the de sequências de
                  aminoácidos, como de epítopos individuais e proteínas, the
                  molecular weight (MW), theoretical pI, amino acid composition,
                  atomic composition, extinction coefficient, estimated
                  half-life and instability index and aliphatic index. Protein
                  molecular weight is determined from the additions of average
                  isotopic masses of amino acids and water molecules, measured
                  in Daltons (Da). Besides, the isoelectric point (pI) is
                  estimated from amino acid pK values defined by Bjellqvist et
                  al. through polypeptide migration studies in immobilized pH
                  gradients with urea. Protein stability is predicted using the
                  instability index, which assigns weighted instability values
                  to 400 dipeptides, based on statistical differences observed
                  between stable and unstable proteins. The instability index
                  (II) can be calculated using these weight values by the
                  formula:
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/equacao-1.webp"
                  alt="equacao"
                  className="equacao_image"
                />
              </div>
              <div className="image__tag">
                <h4 className="h4_text">Protscale</h4>
                <p className="subparagrath">
                  The Expasy software ProtScale tool (available at{" "}
                  <strong>
                    <em>
                      <a
                        href="https://web.expasy.org/protscale/"
                        className="text_ancor"
                      >
                        https://web.expasy.org/protscale/
                      </a>
                    </em>
                  </strong>
                  ) computes and displays two-dimensional profiles of protein
                  sequences using amino acid scales, such as hydropathicity or
                  secondary structure parameters. It offers 50 predefined
                  scales, derived mostly from experimental studies. The method
                  applies a sliding window across the sequence, calculating the
                  average scale value at each position to generate the plot.The
                  plot shows the hydropathicity score (y-axis) of each amino
                  acid according to its position in the protein sequence order
                  (x-axis) in 50-amino acid intervals. Furthermore, the tool
                  separates the positions into groups of 10 amino acids each in
                  the table, making it possible to analyze which positions
                  correspond to each epitope.
                </p>
              </div>
              <div className="image__tag">
                <h1 className="subtittle">ALPHAFOLD</h1>
                <p className="subparagrath">
                  The AlphaFold Server is a web service that predicts the 3D
                  structures of proteins, nucleic acids, ligands, ions, and
                  their chemical modifications. It is based on the AlphaFold 3
                  model, which builds on AlphaFold 2 by generating the 3D
                  structures of multiple molecules, including large biomolecules
                  and small ligands. The software also models chemical
                  modifications that influence cellular function and disease.
                  These predictions are produced using a diffusion-based neural
                  network, which starts from a cloud of randomly placed atoms
                  and gradually refines their positions over multiple steps.
                  AlphaFold 3 interprets sequences and structural contexts,
                  embedding information about physicochemical properties,
                  evolutionary relationships, and stereochemistry. These
                  embeddings guide the diffusion process, allowing the model to
                  naturally converge on accurate molecular structures that
                  capture both local atomic interactions and the overall shape
                  and organization of the molecules.
                </p>
              </div>
              <div className="image__tag">
                <h1 className="subtittle">PYMOL</h1>
                <p className="subparagrath">
                  The Pymol is a software used to visualize 3D molecular
                  structures, such as protein, rendering structural data from
                  archives in PDB (Protein Data Bank), mmCIF (as the file from
                  AlphaFold3) and other file formats. Using these archives,
                  Pymol reads the atomic coordinates (x, y and z) to generate
                  graphical representations, which contains evidenced molecular
                  structure characteristics. For example, Pymol generates
                  surfaces, bonds and atoms from these proteins, represented by
                  geometric forms (such as triangles and cylinders). Parts of
                  the protein sequence may be evidenced by different colours in
                  Pymol, which, in our project, is used to analyse the different
                  epitope secondary structure.
                </p>
              </div>
              <div className="image__tag">
                <h1 className="subtittle">RAMACHANDRAN</h1>
                <p className="subparagrath">
                  The MolProbity software (available at{" "}
                  <strong>
                    <em>
                      <a
                        href="https://molprobity.biochem.duke.edu/"
                        className="text_ancor"
                      >
                        https://molprobity.biochem.duke.edu/
                      </a>
                    </em>
                  </strong>
                  ) presents the Ramachandran plot, containing the possible
                  torsion angles of a protein's main chain (backbone), both ϕ
                  (phi), which is the torsion angle around the N-Cα bond, and ψ
                  (psi), which corresponds to the torsion angle around the Cα-C
                  bond. The Ramachandran plot consists of a diagram that plots ϕ
                  on the x-axis and ψ on the y-axis, indicating which
                  combinations of these angles are energetically permitted (or
                  prohibited) due to steric collisions between atoms. From this,
                  it is possible to validate the protein's tertiary structure,
                  as it demonstrates which conformations are considered stable,
                  highlighting the percentage of residues in permitted and
                  favorable regions.
                </p>
              </div>
              <div className="image__tag">
                <h1 className="subtittle">GALAXY REFINE</h1>
                <p className="subparagrath">
                  The Galaxy Refine software (
                  <strong>
                    <em>
                      <a
                        href="https://galaxy.seoklab.org/cgi-bin/submit.cgi?type=REFINE"
                        className="text_ancor"
                      >
                        https://galaxy.seoklab.org/cgi-bin/submit.cgi?type=REFINE
                      </a>
                    </em>
                  </strong>
                  ) performs a short molecular dynamics simulation, perturbing
                  the molecule and subsequently obtaining a more relaxed
                  molecular structure locally and in side chains, in order to
                  improve its prediction regarding the torsion angles between
                  the atoms. Initially, this program modifies the side chain
                  structure, verifying its position, rotation, and conformation.
                  The beta-carbons (neighbors) are counted for each residue, and
                  if a typical distribution is found, the conformation to be
                  considered will be that of the initial protein. After refining
                  the side chains, repetitive relaxations of the structure are
                  performed using two different energies, via molecular dynamics
                  with a time step of 4 fs after the structure perturbation. The
                  lowest-energy simulation, performed for 0.6 ps, generates 32
                  models with average relaxation, returning only one relaxed
                  model, with the best score. The simulation with more
                  aggressive energies, performed for 0.8 ps, produces 32 models,
                  returning as relaxed models from 2 to 5. Both simulations are
                  based on calculations of molecular mechanics energy via
                  CHARMM22 force field, interaction energy via Lennard-Jones,
                  potential energy using Coulomb, dipolar potential
                  energy-DFIRE, solvation free energy by FACTS, hydrogen bond
                  energy, solvent surface area accessibility (SASA) energy and
                  angular torsion energy of side chains.
                </p>
              </div>
              <div className="image__tag">
                <h1 className="subtittle">QUERYSOL</h1>
                <p className="subparagrath">
                  QuerySol is a tool (available at:{" "}
                  <strong>
                    <em>
                      <a
                        href="https://protein-sol.manchester.ac.uk/"
                        className="text_ancor"
                      >
                        https://protein-sol.manchester.ac.uk/
                      </a>
                    </em>
                  </strong>
                  ) for predicting the solubility of proteins upon
                  overexpression in E. coli. It estimates solubility based on
                  sequence-derived physicochemical parameters such as amino acid
                  composition, charge, and hydrophobicity. The prediction relies
                  on logistic regression models trained on experimental data,
                  and the output is a probability score of solubility. This is
                  valuable for multi-epitope proteins, as solubility strongly
                  influences expression feasibility and downstream purification.
                </p>
              </div>
              <div className="image__tag">
                <h1 className="spreading__container__text">
                  MOLECULAR DYNAMICS SIMULATIONS
                </h1>
                <p className="subparagrath">
                  Prior to the simulations, the protein models were analyzed
                  with respect to their protonation states at pH 7 to ensure
                  appropriate charge distributions at the PDB2PQR servitor.
                  Molecular dynamics simulations were then performed using NAMD3
                  via the Linux Ubuntu terminal, with the simulation workflow
                  including the following stages: minimization, annealing, NVT
                  equilibration, NPT equilibration, and production, totaling 150
                  ns of simulation to DenV, ChikV and Panflavi multiepitope
                  proteins, and following stages: minimization, annealing, NPT
                  equilibration, and production, totaling 8.5 ns of simulation
                  to ZikV multiepitope protein. Simulation input and output
                  files were prepared and managed using VMD, while structural
                  analyses were carried out using AmberTools24 and visualized
                  with GRACE (see protocols page). Analyses included RMSD, RMSF,
                  SASA, and Rg, to monitor structural stability,
                  residue-specific flexibility, epitope exposition, and overall
                  protein compactness, respectively.
                </p>
                <p className="subparagrath">
                  The simulations and analyses were conducted in collaboration
                  with the Molecular Modeling and Dynamics Laboratory at the
                  Institute of Biophysics, from UFRJ, under the supervision of
                  Professor Dr. Pedro Pascutti.
                </p>
                <h1 className="subtittle">TOOLS</h1>
                <h4 className="h4_text">PBD2PQR</h4>
                <p className="subparagrath">
                  PDB2PQR is a tool that calculates the protonation states of
                  proteins. The Poisson-Boltzmann server provides this software
                  at:{" "}
                  <strong>
                    <em>
                      <a
                        href="https://server.poissonboltzmann.org/pdb2pqr"
                        className="text_ancor"
                      >
                        https://server.poissonboltzmann.org/pdb2pqr
                      </a>
                    </em>
                  </strong>
                  . It uses the CHARMM force field to estimate pKa values of
                  residues based on the linearized Poisson-Boltzmann equation.
                  In this approach, the protein is described by its partial
                  charges and placed within a dielectric continuum, with a
                  dielectric constant of 80 for the solvent and between 4 and 20
                  for the protein. The pKa values are computed using the PROPKA
                  tool, which determines the pKa of ionizable residues by
                  comparing the electrostatic energy difference between the
                  charged and uncharged states of the protein. Finally, the
                  Protein Data Bank (PDB) file is converted into the PQR format,
                  which includes information about atomic charges and van der
                  Waals radius from biomolecules.
                </p>
                <h4 className="h4_text">VMD</h4>
                <p className="subparagrath">
                  Visual Molecular Dynamics (VMD) is a program for the
                  visualization and analysis of molecular structures,
                  particularly biological systems like proteins, nucleic acids,
                  and lipids. It is a versatile tool that reads molecular
                  structures and trajectories from various simulation software,
                  such as NAMD, GROMACS, and Amber. VMD is designed to handle
                  large datasets, making it a cornerstone for post-simulation
                  analysis. VMD's core function is to allow viewing and
                  interacting with molecular data. It provides a wide range of
                  tools for rendering molecules in various styles and coloring
                  schemes. VMD serves as a central platform for:
                </p>
                <p className="subparagrath">
                  Trajectory Analysis: It can animate and analyze the
                  time-dependent changes in molecular systems, allowing for the
                  calculation of properties like RMSD, RMSF, and radius of
                  gyration.
                </p>
                <p className="subparagrath">
                  System Preparation: VMD can be used to prepare systems for a
                  simulation, such as solvating a protein, adding ions, or
                  generating input files. VMD simplifies the process of working
                  with molecular data by integrating these diverse capabilities
                  into a single, intuitive platform, which is why we used to
                  both visualize models and generate scripts for simulations and
                  analysis.
                </p>
                <h4 className="h4_text">NAMD</h4>
                <p className="subparagrath">
                  Nanoscale Molecular Dynamics (NAMD) is a widely used program
                  for running molecular dynamics simulations. To perform a
                  simulation, NAMD requires a force field, which is a set of
                  parameters that defines how atoms interact. While NAMD is a
                  simulation engine, it does not have a native force field.
                  Instead, it reads and uses parameters from other well-known
                  force fields, such as those from the CHARMM and AMBER
                  families, such as CHARMM36 that we used at simulations.
                </p>
                <h4 className="h4_text">AMBERTOOLS</h4>
                <p className="subparagrath">
                  AmberTools24 is a suite for molecular dynamics (MD) simulation
                  setup, parameterization, and analysis. It allows energy
                  minimization, solvation, assignment of force fields, and
                  trajectory analysis. Cpptraj, one of its key modules, computes
                  descriptors such as root mean square deviation (RMSD), root
                  mean square fluctuation (RMSF), radius of gyration (Rg), and
                  solvent accessible surface area (SASA) (Roe & Cheatham, 2013).
                </p>
                <h4 className="h4_text">GRACE</h4>
                <p className="subparagrath">
                  Xmgrace is a graphical plotting tool widely used to visualize
                  simulation data. It supports plotting of RMSD, RMSF, Rg, and
                  SASA time series, enabling clear interpretation of dynamic
                  behavior. By combining cpptraj outputs with Xmgrace,
                  researchers can monitor folding patterns and surface exposure
                  of epitopes, essential parameters in assessing immunogenic
                  accessibility of a multi-epitope construct.
                </p>
              </div>
              <div className="image__tag">
                <div className="image__tag">
                  <h1 className="subtittle">ANALYSIS</h1>
                  <h4 className="h4_text">RMSD</h4>
                  <p className="subparagrath">
                    The Root Mean Square Deviation (RMSD) analysis measures the
                    difference in atomic coordinates between two superimposed
                    molecular structures. It quantifies structural variations
                    and dynamic changes in macromolecules. RMSD is commonly used
                    in molecular dynamics simulations to compare the initial and
                    final conformations, allowing the assessment of structural
                    stability and equilibration over time.
                  </p>
                  <p className="subparagrath">
                    This analysis assumes that the structures are rigid and
                    seeks a global minimum conformation during the course of the
                    simulation. RMSD is calculated using the following equation:
                  </p>
                  <img
                    src="https://static.igem.wiki/teams/5813/modeling/rmsd.webp"
                    alt="RMSD math"
                    className="rmsd_image"
                  />
                  <p className="subparagrath">
                    Where ri is the distance of coordinate between atom i in the
                    two structures at times t and 0, respectively, and N is the
                    number of atoms in the domain of interest. The results are
                    presented in a plot showing RMSD values on the y-axis
                    against the time of simulation on the x-axis. RMSD values
                    below 3.0 Å are generally considered indicative of a stable
                    and well-preserved structure, suggesting that the molecule
                    did not undergo significant conformational changes during
                    the simulation. Furthermore, we can also consider models
                    that presented values near 6.0 Å stable, depending on the
                    protein size.
                  </p>
                </div>
                <div className="image__tag">
                  <h4 className="h4_text">RMSD</h4>
                  <p className="subparagrath">
                    The Root Mean Square Fluctuation (RMSF) analysis is a method
                    used in molecular dynamics (MD) simulations to measure the
                    positional stability and conformational flexibility of a
                    protein. This analysis quantifies the average fluctuation of
                    each individual atom or residue from its average position
                    over the course of the entire simulation. Unlike RMSD, which
                    tracks the overall movement of the entire protein, RMSF
                    provides a residue-by-residue view of flexibility. The RMSF
                    for an atom or residue i is calculated using the following
                    equation:
                  </p>
                  <img
                    src="https://static.igem.wiki/teams/5813/modeling/rmsf.webp"
                    alt="rmsf"
                    className="rmsd_image"
                  />
                  <p className="subparagrath">
                    Where I is the total number of frames in the simulation
                    trajectory, and ri(j) represents the coordinate of atom i at
                    time j from its average position (ri). The results are
                    presented in a plot showing RMSF values on the y-axis
                    against the residue number on the x-axis.
                  </p>
                  <p className="subparagrath">
                    Generally, a residue with an RMSF value below 2 Å
                    (angstroms) is considered to be a part of a stable, rigid
                    region with minimal movement. Higher RMSF values indicate
                    greater flexibility, often seen in surface loops or
                    unstructured regions of the protein.
                  </p>
                </div>
                <div className="image__tag">
                  <h4 className="h4_text">RG</h4>
                  <p className="subparagrath">
                    The Radius of Gyration (RG) is a property used to measure
                    the compaction or spatial extent of a molecule. It gives
                    important insights into the conformational changes of a
                    protein during a molecular dynamics simulation. A smaller RG
                    value indicates a more compact and tightly folded structure,
                    while a larger value suggests a more extended or unfolded
                    conformation. The RG is defined as the mass-weighted root
                    mean square distance of all atoms from the molecule's center
                    of mass. It can be calculated for a single snapshot in time
                    using the following equation:
                  </p>
                  <img
                    src="https://static.igem.wiki/teams/5813/modeling/rg.webp"
                    alt="rg image"
                    className="rmsd_image"
                  />
                  <p className="subparagrath">
                    Where mi is the mass of atom i and ri is the position of
                    atom i with respect to the molecule's center of mass.
                  </p>
                </div>
                <h4 className="h4_text">SASA</h4>
                <p className="subparagrath">
                  The Solvent Accessible Surface Area (SASA) is the surface area
                  of a molecule that is accessible to a solvent. SASA is a
                  crucial metric in molecular simulations and structural biology
                  as it provides insights into a protein's folding, stability,
                  and its interaction with a surrounding solvent like water. It
                  is typically measured in square angstroms (Å²). SASA is
                  calculated computationally using a geometric algorithm. The
                  most common method, simulates a solvent molecule as a probe
                  sphere, usually with a radius of 1.4 Å, approximating a water
                  molecule, that is rolled along the van der Waals surface of
                  the protein. The surface area traced out by the center of this
                  probe sphere is the SASA.
                </p>
                <p className="subparagrath">
                  SASA is calculated computationally using a geometric
                  algorithm. The most common method, simulates a solvent
                  molecule as a probe sphere, usually with a radius of 1.4 Å,
                  approximating a water molecule, that is rolled along the van
                  der Waals surface of the protein. The surface area traced out
                  by the center of this probe sphere is the SASA.
                </p>
                <h4 className="h4_text">CLUSPRO</h4>
                <p className="subparagrath">
                  ClusPro is an automated protein-protein docking server
                  available at:{" "}
                  <strong>
                    <em>
                      <a href="https://cluspro.org/" className="text_ancor">
                        https://cluspro.org/
                      </a>
                    </em>
                  </strong>
                  . It samples thousands of docked conformations using fast
                  Fourier transform (FFT) correlation methods, clusters them
                  based on RMSD, and refines the most populated clusters. The
                  scoring function considers van der Waals interactions,
                  electrostatics, and desolvation energy (Desta et al., 2023).
                  This is particularly relevant for predicting how a
                  multi-epitope protein interacts with target antibodies or
                  immune receptors (e.g., B-cell receptors, MHC molecules),
                  allowing in silico validation of epitope accessibility and
                  binding.
                </p>
              </div>
            </Accordion>
          </div>

          <div className="image__tag">
            <h1 className="spreading__container__text">Our proteins</h1>
            <h1 className="subtittle" id="zme">
              ZME
            </h1>
            <img
              src="https://static.igem.wiki/teams/5813/modeling/mascotes-zme-ezgif-com-crop.webp"
              alt="zme mascote"
              className="chickme_mascote"
            />
            <h2 className="h4_text">Overview</h2>
            <p className="subparagrath">
              Developing the multi-epitope ZME protein, we first selected
              Brazilian ZIKV epitopes from the scientific literature and
              analyzed their identity with other arboviruses. The most promising
              epitopes were then joined using linkers to construct the ZME
              protein, which then had its physicochemical parameters and
              tertiary structure analyzed. Finally, molecular dynamics analysis
              of the ZME protein was performed to analyze the docking between
              the protein and the antibody. This process of the ZME protein
              construction is visually demonstrated in the table diagram bellow.
            </p>
            <img
              src="https://static.igem.wiki/teams/5813/modeling/zme.svg"
              alt="zme fluxograma"
              className="zme_fluxograma"
            />
          </div>

          <Accordion title="Construction and Analysis">
            <div className="practices__banner">
              <div className="container_model">
                <h1 className="subtittle">Analysis of ZIKA Proteomes</h1>
                <p className="subparagrath">
                  The Zika complete proteins that circulated in the last 10
                  years were retrieved from The accession numbers are:
                </p>
                <p className="subparagrath">
                  ARB07967; ARB07962; AYV74916; ANC90426; AOY08538; ARU07076;
                  ARU07074; ARU07075; APY24198; APY24200; AYV74936; AMB18850;
                  AMA12085; AMD16557; AMK49164; ALU33341; ASB32509; AMK49165;
                  AXF50016; AXF50014; AOY08541; AMA12087; ALL27019; APH11492
                </p>
                <p className="subparagrath">
                  Then they were compared with Dengue (serotypes 1,2,3,4) and
                  Yellow fever virus proteomes with accession numbers:
                </p>
                <p className="subparagrath">
                  <strong>DENV:</strong> WNN20130.1; WNN20131.1; WMM36235.1;
                  XEO29467.1; XDT57247.1; WYA80442.1; XGZ23325.1; XDT57246.1;
                  XDT57284.1; XDT57289.1; WNO50267.1
                </p>
                <p className="subparagrath">
                  <strong>JFV:</strong> AVQ67777; AWB14997; AWB15001; AWB15003;
                  AWB14994; QDA77104; QBK94341; QBK94342; ATN45408
                </p>
              </div>
              <div className="container_model">
                <h1 className="subtittle">Epitope selection</h1>
                <p className="subparagrath">
                  <em>Identity to other virus</em>
                </p>
                <p className="subparagrath">
                  Brazilian Zika epitopes were selected from the literature and
                  confirmed using the sequences retrieved above. We used the
                  Epitope Conservancy Analysis tool, at IEDB, to analyze the
                  identity between previously selected epitopes and the
                  proteomes of DENV and yellow fever virus (YFV). Those epitopes
                  with identity higher than 60% were excluded (see table 1)
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/table-1.webp"
                  alt="table_1"
                  className="table_model_1"
                />
                <h5 className="reference_text">
                  Table 1. Selected epitopes based on their identity to YFV and
                  DENV
                </h5>
              </div>

              <div className="container_model">
                <h1 className="subtittle">Protein construction</h1>
                <p className="subparagrath">
                  <em>Protein design</em>
                </p>
                <p className="subparagrath">
                  For construction of the protein sequence, the selected
                  epitopes were randomly organized and linked using the linker
                  GPGPG. This linker was used as glycine gives flexibility to
                  the protein and proline a rigidity. These two characteristics
                  allow flexibility to the protein without collapsing its
                  structure. At the N terminal the sequence MGGS was added. M
                  was added as the first aminoacid while the GGS gives
                  flexibility to the protein. Also a 6XHIS-TAG was added to the
                  C-terminal to allow purification in Ni2+-Sepharose, and
                  visualization in Western Blots. The protein sequence is
                  indicated in figure 1.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/esquema-image-2.webp"
                  alt="esquema 2"
                  className="esquema_image_2"
                />
                <h5 className="reference_text">
                  Figure 1: The final sequence is displayed with each epitope
                  colored each by a different color, linkers are in yellow,
                  start sequence in wheat and histag in white.
                </h5>
              </div>
              <div className="container_model">
                <h1 className="subtittle">
                  Analysis of physicochemical properties
                </h1>
                <p className="subparagrath">
                  The physicochemical properties of the final protein were
                  evaluated by PROTPARAM and solubility were predicted by
                  QuerySolby and Hydrophatic map (Kyte & Doolittle) was built by
                  PROTSCALE which can be seen in table 2 and figure 2. From
                  these the isoelectric point, instability index, solubility and
                  gravy index are very important as we want a stable, soluble
                  protein, with low hydrophobicity and next to neutral pI. Our
                  protein passed all these issues. The Gravy index showed that
                  the protein was soluble, but another approach is to analyze
                  the Kyte & Doolittle hydrophobicity plot which indicates
                  specifically which regions are hydrophilic (values below
                  zero), likely to be surface-exposed. Exposure to the surface
                  increases the chance of being recognized by patients'
                  antibodies
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/esquema-image-3.webp"
                  alt="esquema 3"
                  className="esquema_image_3"
                />
                <h5 className="reference_text">
                  Figure 2: A- QuerySol ZME average solubility in comparison to
                  E. coli; B- Kyte & Doolittle hydropathy map of ZME.
                </h5>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/table-2.webp"
                  alt="table_2"
                  className="table_2"
                />
                <h5 className="reference_text">
                  Table 2: Physicochemical properties from multiepitope peptide
                  rZME.
                </h5>
              </div>

              <div className="container_model">
                <h1 className="subtittle">Tertiary Structure</h1>
                <p className="subparagrath">
                  The alphafold 3 server was used to analyze the possible
                  structure of ZME which was observed and coloured using Pymol.
                  The structure shows 15% of alpha helix, 18% of beta-strands
                  and 67% of coil structures.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/gif-zme.webp"
                  alt="gif ZME"
                  className="esquema_image_4"
                />
              </div>
              <div className="container_model">
                <h1 className="subtittle">
                  Evaluation of protein structure prediction
                </h1>
                <p className="subparagrath">
                  To assess the quality of the prediction generated by AlphaFold
                  3, a Ramachandran plot analysis was performed. The analysis
                  showed that 83.7% of residues were located in allowed regions,
                  while 16.3% were in favorable regions (figure 4). This
                  suggests that while a significant portion of the residues
                  adopts permissible conformations, only a smaller fraction is
                  in the most energetically favorable regions. Such a
                  distribution may indicate the presence of flexible or
                  less-ordered regions within the protein, such as loops or
                  terminal segments, but overall, the structure remains
                  acceptable for further analyses and modeling purposes. As the
                  multiepitope protein is a synthetic protein Alphafold 3 can
                  not predict the exact structure.
                </p>
                <h1 className="subtittle">MOLECULAR DYNAMICS SIMULATION</h1>
                <p className="subparagrath">
                  Molecular dynamics simulations were performed on the Zika
                  multiepitope protein for 9.5 ns to assess its structural
                  stability and flexibility. Alignment of the pre- and post-MD
                  models revealed a root mean square deviation (RMSD) of
                  approximately 9 Å (Figure 1), indicating that the protein
                  underwent conformational adjustments and adopted a more
                  relaxed, energetically favorable structure. The RMSD
                  trajectory (Figure 2A) showed an initial rise followed by
                  partial stabilization around 6 Å, suggesting that the global
                  fold of the protein is maintained despite local
                  rearrangements. The radius of gyration (Rg) (figure 2B) showed
                  an average value of ~26 Å, starting at approximately 18 Å and
                  decreasing to 16 Å by the end of the simulation. This
                  reduction indicates that the protein underwent compaction
                  during the simulation, suggesting the adoption of a more
                  stable and energetically favorable conformation. After that,
                  we also analyzed the molecular flexibility through root mean
                  square fluctuation (RMSF), figure 2C. This analysis was
                  performed considering all residues of the ZME protein, and it
                  was observed that most residues displayed RMSF values higher
                  than 2.0 Å, indicating flexibility of the model. The average
                  RMSF was 3.29 Å, with peaks above 8.0 Å occurring at the
                  terminal regions. Such fluctuations at the N- and C-termini
                  are commonly expected, since terminal residues are less
                  constrained and often remain unstructured in solution. The
                  overall flexibility observed suggests that, while the protein
                  adopts a stable global fold, local mobility may contribute to
                  the exposure of epitopes, potentially enhancing antigen
                  recognition and immunogenicity. Solvent Accessible Surface
                  Area (SASA) analysis revealed that, on average, 10,125 Å² of
                  the protein surface is accessible to the solvent (figure 4),
                  figure 2D. This indicates that a substantial portion of the
                  multiepitope protein is exposed, which is consistent with the
                  RMSF results showing flexibility in key regions. The
                  combination of a stable global fold with solvent-exposed
                  surfaces suggests that the epitopes are accessible for
                  antibody recognition, supporting the protein’s potential as a
                  diagnostic probe.
                </p>

                <img
                  src="https://static.igem.wiki/teams/5813/modeling/artigo-zme.svg"
                  alt="esquema 4"
                  className="esquema_image_4"
                />
                <h5 className="reference_text">
                  Figure 3: ZME protein before (A) and after molecular dynamics
                  simulation (B) and during an alignment (C).
                </h5>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/esquema-image-5.webp"
                  alt="esquema 5"
                  className="esquema_image_5"
                />
                <h5 className="reference_text">
                  Figure 4: Molecular dynamics analysis from ZME protein: A)
                  RMSD plot; B) RMSF plot; C) RG plot; D) SASA plot.
                </h5>
                <p className="subparagrath">
                  Despite the relatively short simulation time, these results
                  indicate that the multiepitope protein maintains overall
                  structural stability while providing sufficient flexibility
                  and accessibility in key regions, making it a promising
                  candidate as a diagnostic probe. The combination of a stable
                  global fold with exposed, flexible epitope regions suggests
                  favorable characteristics for antibody binding, supporting its
                  potential use in serological assays for Zika virus detection.
                </p>
                <p className="subparagrath">
                  After that, we reanalyzed the structural quality and observed
                  that, although only 2.2% of residues were in favorable
                  regions, 98% were in allowed regions (figure 5). This
                  indicates that the overall protein structure remained stable
                  during the simulation, with most residues adopting
                  conformations that are energetically permissible. The small
                  fraction of residues outside favorable regions likely
                  corresponds to flexible loops or terminal segments, which is
                  common and does not compromise the global fold or functional
                  potential of the protein.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/esquema-image-6.webp"
                  alt="esquema 6"
                  className="esquema_image_6"
                />
                <h5 className="reference_text">
                  Figure 5: Ramachandran plot before (A) and after MD simulation
                  (B), showing that 66.7% of residues were in favored regions
                  and 89.1% of residues were in allowed regions; and 97.1% of
                  residues were in favored regions and 100.0% of residues were
                  in allowed regions, respectively.
                </h5>
              </div>
              <div className="container_model">
                <h1 className="subtittle">
                  EVALUATION OF PEPTIDE DOCKING WITH ANTI-ZIKA ANTIBODIES
                </h1>
                <p className="subparagrath">
                  In order to predict if the ZME multiepitope protein is likely
                  to bind to anti-ZIKV antibodies, a molecular docking was
                  performed between rZME-MD and five PDB documented anti-ZIKV
                  antibodies (figure 6). For this the ZME-MD was submitted to
                  peptide docking with elucidated anti-Zika antibodies light
                  fraction from Protein Data Bank (
                  <strong>
                    <em>
                      <a href="https://www.rcsb.org/" className="text_ancor">
                        https://www.rcsb.org/
                      </a>
                    </em>
                  </strong>
                  ) (6DFI; 5VIG; 8EF3; 8EF0; 8EF1) using ClusPro peptide
                  docking, then analysed in Pymol (figure 6). We identified that
                  all antibodies bonded to the ZME model. The docking of the
                  epitope constructs via ClusPro yielded center cluster energy
                  scores ranging from -669 to -733 kcal/mol and lowest-energy
                  poses spanning -729 to -944 kcal/mol across clusters. Notably,
                  the zme/8EF3-B lowest-energy model (-944 kcal/mol, cluster
                  size 66, bonded to epitope ZG) and the zme/5VIG-L model (-876
                  kcal/mol, cluster size 192, bonded to epitope ZE) suggest
                  particularly favorable binding. These values approach the
                  scale of binding energies reported in successful
                  peptide-protein docking studies, such as docking antimicrobial
                  peptides to viral proteins (e.g., -1100 to -1183 kcal/mol).
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/esquema-image-7.webp"
                  alt="esquema 7"
                  className="esquema_image_7"
                />
                <h5 className="reference_text">
                  Figure 6: Analysis of peptide binding to ZIKV antibodies.
                  Docking analysis in ClusPro 2.0 between ZME-MD and
                  PDB-catalogued anti-ZIKV antibody light chains. The figure
                  extracted from PyMOL highlights hydrogen bonds (in yellow)
                  formed between the antibodies (shown in pale cyan) and the
                  epitopes of the ZME-MD protein. The accompanying table
                  presents the number of cluster members for each complex, the
                  corresponding weighted scores in Kcal/mol, and indicates which
                  specific epitope is involved in the interaction with each
                  antibody.
                </h5>
              </div>
              {/* <h1 className="subtittle">Next steps and Implementation of ZME multiepitope protein as antigen in Elisa tests</h1>
              <p className="subparagrath">Refer to the Results page for a e detailed discussion of the implementation of ZME multiepitope protein in ELISA tests. In summary, the modelled proteins could be used in diagnostics of Zika infected sera, and pretends to be tested against Dengue infected sera.</p> 
              */}
            </div>
          </Accordion>
          <div className="container_model">
            <h1 className="spreading__container__text" id="dme">
              DME
            </h1>
            <img
              src="https://static.igem.wiki/teams/5813/modeling/mascotes-dme-ezgif-com-crop.webp"
              alt="dme mascote"
              className="chickme_mascote"
            />
            <h4 className="h4_text">Overview</h4>
            <p className="subparagrath">
              Developing multiepitope protein models to detect DENV, we used
              different modeling softwares. First, epitopes of different lengths
              for each virus were selected and tested in silico, for
              antigenicity and sequence identity with other arboviruses and
              SARS-CoV-2. Then, the most promising epitopes were selected and
              integrated using linkers, forming multiple models for each protein
              (each protein model made of epitopes with different types of
              linkers). The different multiepitope protein sequences were then
              analyzed for physicochemical parameters, hydrophobicity and
              tertiary structure, which was validated by assesses using the
              Ramachandran plot. Finally, the models with the best predictions
              were selected.
            </p>
            <img
              src="https://static.igem.wiki/teams/5813/modeling/dme-2.webp"
              alt="dme 2"
              className="dme_image_2"
            />
          </div>
          <div id="construction">
            <Accordion title="Construction and Analysis">
              <div className="image__tag">
                <div className="practices__banner">
                  <div className="container_model">
                    <h1 className="subtittle">Epitope selection</h1>
                    <p className="subparagrath">
                      <em>New DME Proteins</em>
                    </p>
                    <p className="subparagrath">
                      Through IEDB, we selected epitopes with predetermined
                      characteristics that align with the purpose of our model.
                      Therefore, we chose linear epitopes to facilitate
                      recombination using alignment, fusion, and elongation
                      techniques. Furthermore, the selected experiments were
                      developed with B cells, which are responsible for forming
                      antibodies (the main target of detection in serological
                      tests). These epitopes are components of the E and NS1
                      proteins of DENV types 1, 2, 3, and 4 polyproteins, which
                      are more externalized and, consequently, more exposed to
                      antibody interaction. Because our goal is for
                      multi-epitope proteins to interact with antibodies present
                      in human sera, we standardized the selection of
                      experiments with human hosts at the IEDB. Finally, we
                      selected experiments with infectious diseases, since the
                      development of dengue is due to an infectious process.
                      Therefore, based on the results obtained from these
                      analyses, we selected 1,339 new epitopes, ranging in size
                      from 6 to 20 amino acids.
                    </p>
                    <p className="subparagrath">
                      <em>Identity and Gravy</em>
                    </p>
                    <p className="subparagrath">
                      Similarly to the identity analysis done during ZME protein
                      development, we used IEDB Epitope Conservancy Analysis
                      tool to analyze the identity between the 1,339 previously
                      selected epitopes and CHIKV, ZIKV, yellow fever virus
                      (YFV), and COVID-19 (SARS-CoV-2) proteomes. The protein
                      sequences chosen to analyze were the same as the ZME
                      protein (described on the topic “Identity and GRAVY” on
                      the “ZME protein” part on this Model page). Epitopes with
                      maximum identity lower than 60% were chosen to avoid
                      cross-reaction with antibodies raised against these
                      viruses.
                    </p>
                    <p className="subparagrath">
                      The selected epitopes then were filtered to those having a
                      negative GRAVY index , as epitopes with negative GRAVY
                      values can be considered hydrophilic. We expect to combine
                      different hydrophilic epitopes that will contribute to
                      construct a hydrophilic protein, which will enhance the
                      exposure of each individual epitope for interaction with
                      serum antibodies in the serological test. Based on the
                      analysis of both identity and Gravy index, 236 out of the
                      1339 epitopes previously selected were approved for
                      further analysis.
                    </p>
                  </div>
                  <div className="container_model">
                    <h1 className="subtittle">VAXIJEN INDEX</h1>
                    <p className="subparagrath">
                      The VaxiJen index was used to analyze the antigenicity of
                      epitopes. Each individual epitope was analyzed in the
                      server choosing the “virus” as the target organism.
                      Epitopes were filtered to those having a value higher than
                      0.5 (which predicts the epitope as antigenic). Thus, 15%
                      of the 236 new epitopes previously selected, which
                      corresponds to 36 epitopes..
                    </p>
                    <p className="subparagrath">
                      <em>
                        Removal od Epitopes with Cysteine and negative
                        immunological results.
                      </em>
                    </p>
                    <p className="subparagrath">
                      Next, we observed that some epitopes contained a cysteine
                      within the sequence. These epitopes were filtered out as
                      Cys residues can form disulfide bonds within the protein
                      (if more than one is present) or between monomers, which
                      could lead to protein aggregates that may hide epitopes.
                      Finally, we excluded epitopes that showed at least one
                      negative result in the immunologic tests described at the
                      IEDB database (seen in the literature), to avoid epitopes
                      that could lead to false negative results. Considering it,
                      7 from the 36 previously selected epitopes were chosen to
                      be used on multiepitope protein assembly.
                    </p>
                    <p className="subparagrath">
                      <em>Epitope Elongation </em>
                    </p>
                    <p className="subparagrath">
                      Epitope elongation consists of fusing two sequences with
                      overlapping regions. We applied this technique to increase
                      epitope length, since all previously selected epitopes had
                      a maximum length of 15 amino acids. Moreover, this method
                      aimed to improve protein flexibility, as the initial
                      constructs displayed rigidity, which increased instability
                      (
                      <strong>
                        <a
                          href="/rio-ufrj-brazil/engineering"
                          className="text_ancor"
                        >
                          see Engineering Rio-UFRJ-Brazil iGEM 2025 page
                        </a>
                      </strong>
                      ). Elongation was performed using the IEDB Epitope Cluster
                      Analysis tool (
                      <strong>
                        <em>
                          <a
                            href="http://tools.iedb.org/cluster/"
                            className="text_ancor"
                          >
                            http://tools.iedb.org/cluster/
                          </a>
                        </em>
                      </strong>
                      ), which groups epitopes into clusters. We uploaded the
                      “.FASTA” sequences of the 7 selected epitopes
                      individually, using a sequence identity threshold of 70%.
                      This approach allowed the tool to cluster epitopes with at
                      least 70% homology, enabling elongation of 3 out of the 7
                      epitopes.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/27.svg"
                      alt="table 1"
                      className="table_1"
                    />
                    <h5 className="reference_text">
                      Table 1: In the first column are the epitopes for which
                      elongation was possible, shown before elongation. In the
                      third column, those same epitopes are presented after
                      elongation. This process was carried out using the IEDB
                      software in the Epitope Cluster Analysis tool, which
                      identified epitopes with at least 70% similarity (column
                      2) to those in column 1.
                    </h5>
                    <p className="subparagrath">
                      To confirm the antigenicity of these elongated epitopes,
                      we used the IEDB BepiPred tool. Residues scoring above the
                      0.5 threshold were considered likely antigenic and
                      highlighted in yellow in the output plot, with the Y-axis
                      representing residue scores and the X-axis representing
                      sequence positions. The analysis revealed that the
                      elongated epitopes maintained antigenicity, particularly
                      in their central residues. This result is especially
                      relevant, as central regions are more likely to interact
                      with antibody sequences.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/esquema-image-8.webp"
                      alt="esquema 8"
                      className="esquema_image_8"
                    />
                    <h5 className="reference_text">
                      Figure 1: (A) BepiPredi 2.0 plot of antigenicity
                      probability from QPTELRYSWKTWGKAKMLSTELH epitope. (B) I
                      BepiPredi 2.0 plot of antigenicity probability from
                      TELKYSWKAWGKAKMLSTELHNH epitope. (C ) BepiPredi 2.0 plot
                      of antigenicity probability from
                      VIGVLEQGKRTLTPQPMELKYSWKTWGKAKIVTAETQN epitope.
                    </h5>
                    <p className="subparagrath">
                      Furthermore, to ensure that the three elongated epitopes
                      remained specific to dengue and not cross-reactive with
                      other arboviruses, we first evaluated their sequence
                      identity against ZIKV, YFV, and SARS-CoV-2. Using the
                      Epitope Conservancy Analysis tool from IEDB, we confirmed
                      that their maximum sequence identity did not exceed 50%
                      for any of these viruses. This threshold was chosen to
                      minimize the risk of cross-reactivity, ensuring that the
                      epitopes are more likely to be recognized by
                      dengue-specific antibodies. In parallel, we assessed their
                      GRAVY index using the ProtParam tool from Expasy. All
                      three elongated epitopes presented negative GRAVY values,
                      confirming their hydrophilic character and supporting
                      their potential solubility in human serum. As expected,
                      elongation did not compromise either specificity or
                      hydrophilicity, reinforcing the suitability of these
                      epitopes for diagnostic applications.
                    </p>
                  </div>
                  <div className="container_model">
                    <h1 className="subtittle">
                      Adding other epitopes not found in iEDB
                    </h1>
                    <p className="subparagrath">
                      <em>DME-BR EPITOPES</em>
                    </p>
                    <p className="subparagrath">
                      The multi-epitope protein developed by the iGEM 2021
                      Rio-UFRJ-Brazil team (see Model Rio-UFRJ-Brazil iGEM 2021
                      page) was constructed from the selection of 15 epitopes
                      described by Rao et al., which are linear IgG-specific
                      dengue virus epitopes identified through Pepscan analysis,
                      phage display, and computational predictions. The reported
                      epitopes originate from the envelope (E) and
                      non-structural protein 1 (NS1). In a subsequent
                      interaction, the team also included another epitope
                      reported to differentiate between Zika- and
                      dengue-infected patients in peptide-based ELISA
                      experiments. To optimize these epitopes for the Brazilian
                      population, they were compared against the proteome of
                      Brazilian dengue strains using the Clustal Omega multiple
                      sequence alignment tool (
                      <strong>
                        <em>
                          <a
                            href="https://www.ebi.ac.uk/Tools/msa/clustalo/"
                            className="text_ancor"
                          >
                            https://www.ebi.ac.uk/Tools/msa/clustalo/
                          </a>
                        </em>
                      </strong>
                      ). This tool aligns three or more biological sequences
                      (protein or nucleic acid) of similar length to identify
                      regions of similarity that may indicate functional,
                      structural, and/or evolutionary relationships.
                    </p>
                    <p className="subparagrath">
                      Epitopes that displayed differential residues between
                      Brazilian strains and those previously reported were
                      selected. These epitopes were also compared to
                      corresponding sequences in the ZIKV and YFV proteomes.
                      Ultimately, nine epitopes were selected, which, joined by
                      linkers, constituted the DME-BR protein presented at iGEM
                      2021.
                    </p>
                    <p className="subparagrath">
                      In the iGEM 2025, we selected the epitopes from the DME-BR
                      of iGEM 2021 to use in the new DME protein construction.
                      The improved protocols for multiepitope design established
                      in the development of the new DME constructs was applied
                      to the 9 DME-BR selected epitopes. Each of the nine
                      epitopes was analyzed for antigenicity using VaxiJen 2.0
                      with a cutoff of 0.5, for sequence identity using the
                      Epitope Conservancy Analysis tool from IEDB (with a
                      maximum threshold of 60% identity against ZIKV, YFV, OROV,
                      and SARS-CoV-2), and for hydropathy using the GRAVY index
                      calculated in ProtParam. These combined analyses allowed
                      us to verify that the selected epitopes remained suitable
                      for specific dengue detection.
                    </p>
                    <p className="subparagrath">
                      Importantly, we decided to retain the epitope
                      “DSGCIVSWKNKELKC” from the original DME-BR construct in
                      the new multiepitope protein, because structural
                      predictions showed that the cysteine residues within this
                      sequence are internally bonded, preventing the formation
                      of intermolecular disulfide bridges. This characteristic
                      reduces the risk of unwanted dimerization or aggregation,
                      ensuring that the epitope remains exposed and accessible
                      for antibody recognition. To better illustrate this point,
                      we can visualize highlighting the intramolecular disulfide
                      bond by a model of epitope from AlphaFold.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/758ccfb45a959ea2.webp"
                      alt="fig2"
                      className="dme_figure_2"
                    />
                    <h5 className="reference_text">
                      Figure 2: Epitope “DSGCIVSWKNKELKC” and its disulfide
                      bonds visualised by AlphaFold3.
                    </h5>
                  </div>
                  <div className="container_model">
                    <h1 className="subtittle">Final selected epitopes </h1>
                    <p className="subparagrath">
                      In summary, the final selection consisted of three
                      epitopes from DME-BR which were approved by the analysed
                      parameters described in the last topic (see the topic
                      “DME-BR epitopes” on the “DME protein” part on this page).
                      Also, about the new epitopes, three elongated epitopes
                      (TELKYSWKAWGKAKMLSTELHNH,
                      VIGVLEQGKRTLTPQPMELKYSWKTWGKAKIVTAETQN,
                      QPTELRYSWKTWGKAKMLSTELH), together with four epitopes
                      (RPQPMEHKYSWKSWG, GADVQNTTFIIDGPN, VTVHTGDQHQVGNET and
                      AGPWHLGKLELDFNY) from the “Removal of cysteine-containing
                      epitopes” step, which could not be elongated, were chosen.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/29.svg"
                      alt="table 3"
                      className="table_3"
                    />
                    <h5 className="reference_text">
                      Table 3: Parameters of Length, VaxiJen, Gravy, ZIKV
                      maximum identity, YFV maximum identity, and SARS-CoV-2
                      maximum identity for the three epitopes for which
                      elongation was possible. The values of these parameters
                      before and after elongation are included, being possible a
                      comparison.
                    </h5>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/31.svg"
                      alt="table 4"
                      className="table_3"
                    />
                    <h5 className="reference_text">
                      Table 4: Origin, VaxiJen 2.0 score, GRAVY and DENV maximum
                      identity, ZIKV maximum identity, YFV maximum identity and
                      SARS-CoV-2 maximum identity for the new epitopes chosen
                      for protein assembly. The first three are elongated
                      epitopes and the last four are non-elongated epitopes.
                    </h5>
                  </div>
                  <div className="container_model">
                    <h1 className="subtittle">Construction of the Models </h1>
                    <p className="subparagrath">
                      <em>MODELS</em>
                    </p>
                    <p className="subparagrath">
                      The ten selected epitopes: seven newly designed epitopes
                      (three elongated and four non-elongated) and three
                      epitopes derived from the DME-BR protein, were used to
                      construct two new multiepitope protein models:
                    </p>
                    <ul className="subparagrath">
                      <li>
                        DME.1 - composed exclusively of the seven newly designed
                        epitopes.
                      </li>
                      <li>
                        DME.2 - composed of all ten epitopes, combining the
                        seven new ones with the three derived from DME-BR.
                      </li>
                    </ul>
                    <p className="subparagrath">
                      Both models were built by joining the epitopes with
                      linkers, which are short amino acid sequences that can be
                      inserted between protein domains to connect them without
                      interfering with their structure or function. The linkers
                      selected for model construction were GPGPG, GSGSG, GGGGG,
                      and GGGDEGG, because they are widely used in the design of
                      multiepitope vaccines to provide flexibility, reduce
                      steric hindrance, and ensure proper exposure of epitopes.
                      Specifically, GPGPG and GSGSG promote flexibility and
                      efficient epitope presentation, GGGGG acts as a neutral
                      spacer minimizing structural interference, and GGGDEGG
                      contributes to lowering the isoelectric point (pI) of the
                      protein, improving its solubility and overall
                      physicochemical properties.
                    </p>
                    <p className="subparagrath">
                      Multiple models were therefore generated for both DME.A
                      and DME.B: each version used a different linker (GPGPG,
                      GSGSG, or GGGGG), or the GGGDEGG linker intercalated with
                      one of the other three, independently placed between the
                      epitopes. This strategy resulted in a total of 18
                      structural models of the DME protein.
                    </p>
                    <p className="subparagrath">
                      Initially, we considered only the GPGPG, GSGSG, and GGGGG
                      linkers, and applied them in the construction of models
                      DME.A1, DME.A2, and DME.A3, respectively. This was also
                      applied to the construction of models DME.B1, DME.B2 and
                      DME.B3, respectively. However, these preliminary models
                      exhibited isoelectric points (pI) above the established
                      threshold of 8 (the physicochemical parameter analysis
                      will be discussed in the section Physicochemical
                      Parameters on this Modeling page). For this reason, we
                      opted to intercalate the GGGDEGG linker with each of the
                      other three types of linkers between the epitopes in the
                      protein models, as further detailed in the DBTL page
                      (available at Engineering Rio-UFRJ-Brazil iGEM 2025 page).
                    </p>
                    <p className="subparagrath">
                      In addition, we added a histidine tag (RSHHHHHH) at the
                      C-terminus of all protein models, placed immediately after
                      the sequence of the last epitope. This design feature was
                      introduced to facilitate protein purification during the
                      wet lab phase: following expression of the constructs in
                      the pET28a(+) plasmid induced by IPTG, the recombinant
                      proteins can be selectively captured through the histidine
                      tag, which binds to the nickel ions (Ni²⁺) of the affinity
                      chromatography column (see Protocols Rio-UFRJ-Brazil iGEM
                      2025 page and Results Rio-UFRJ-Brazil iGEM 2025 page for
                      more details).
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/figure-3.webp"
                      alt="figure 3"
                      className="figure_3"
                    />
                    <h5 className="reference_text">
                      Figure 3. The final sequence from DME1 is displayed with
                      each epitope colored each by a different color, linkers
                      are in yellow, start sequence in wheat and histag in
                      white.
                    </h5>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/figure-4.webp"
                      alt="figure 4"
                      className="figure_4"
                    />
                    <h5 className="reference_text">
                      Figure 4: The final sequence from DME2 is displayed with
                      each epitope colored each by a different color, linkers
                      are in yellow, start sequence in wheat and histag in
                      white.
                    </h5>
                  </div>
                  <div className="container_model">
                    <h1 className="subtittle">
                      PHYSICOCHEMICAL PARAMETERS OF THE PROTEIN MODELS
                    </h1>
                    <p className="subparagrath">
                      We evaluated the instability index of each model to select
                      those considered stable, that is, those with an
                      instability index lower than 40. In addition, we also used
                      the GRAVY score (whose calculation was detailed in the
                      “Identity and GRAVY” topic of the “DME protein” section on
                      this Model page) to assess the average hydropathy of each
                      protein sequence, selecting the models that presented
                      GRAVY values below the threshold of 0. Also, since human
                      serum (used in our project's wet lab) has a pH between 6
                      and 8, we used the pI to select protein models that
                      presented pI between 6 and 8 and that, therefore, will
                      probably be soluble in serum. The instability index was
                      analysed by the team to choose a more stable protein (up
                      to 40). And the molecular weight is a parameter that we
                      use as base to compare the molecular weight indicated in
                      the wet lab SDS page step (see Protocols Rio-UFRJ-Brazil
                      iGEM 2025 page and Results Rio-UFRJ-Brazil iGEM 2025 page
                      for more details).
                    </p>
                    <p className="subparagrath">
                      From this, we were able to analyze the hydropathy score of
                      each epitope along the protein. Lower hydropathy scores
                      are associated with greater hydrophilicity of the
                      epitopes, which contributes to increased solubility of the
                      protein when placed in human serum during serological
                      tests (wet lab). We tested different positions of the
                      epitopes within the protein sequence to evaluate the
                      changes in their individual hydropathy scores.
                      Consequently, the order of epitopes in each model was
                      chosen according to the hydropathy plot, prioritizing
                      arrangements where the epitopes displayed lower hydropathy
                      scores (preferably below 0). Furthermore, we observed high
                      probability of our proteins being soluble, having a
                      predicted value of solubility as 0.595 (to DME1) and 0.656
                      (to DME2) at QuerySol, and several epitopes obtained
                      scores below 0 at Kyte & Doolittle analysis.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/figure-5.webp"
                      alt="figure 5"
                      className="figure_5"
                    />
                    <h5 className="reference_text">
                      Figure 5: A- Kyte & Doolittle hydropathy map of DME1; B-
                      QuerySol DME1 average solubility in comparison to E. coli.
                    </h5>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/figure-6.webp"
                      alt="figure 6"
                      className="figure_6"
                    />
                    <h5 className="reference_text">
                      Figure 6: A- Kyte & Doolittle hydropathy map of DME2; B-
                      QuerySol DME2 average solubility in comparison to E. coli.
                    </h5>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/36.svg"
                      alt="table 5"
                      className="figure_6"
                    />
                    <h5 className="reference_text">
                      Table 5: Physicochemical properties from multiepitope
                      peptides DME1 and DME2.
                    </h5>
                  </div>
                  <div className="container_model">
                    <h1 className="subtittle">
                      Prediction of tertiary protein structure: AlphaFold 3.0
                    </h1>
                    <p className="subparagrath">
                      We used AlphaFold 3 to predict the tertiary structures of
                      DME1 and DME2 protein constructs. Each protein sequence
                      was submitted individually to AlphaFold 3, and the
                      generated models were labeled according to their
                      corresponding constructs. We enabled the "seed" option and
                      individually selected the first six seeds. For each seed,
                      AlphaFold 3 generated five predicted tertiary structures,
                      numbered from 0 to 4, in .cif format. We analyzed
                      AlphaFold's scores to select the most reliable models. Two
                      models were chosen. The DME.1 model is composed of 79.8%
                      alpha-helices, 11.9% turns, and 6.7% coil structures. The
                      DME.2 model, on the other hand, consists of 69.4% coils,
                      22.2% beta-strands, and 7.9% turns.
                    </p>
                    <div className="gif_chickme_container">
                      <div>
                        <img
                          src="https://static.igem.wiki/teams/5813/modeling/dme1-ezgif-com-gif-to-webp-converter.webp"
                          alt="git dme1"
                          className="image_1"
                        />
                        <p className="reference_text">DME - 1</p>
                      </div>
                      <div>
                        <img
                          src="https://static.igem.wiki/teams/5813/modeling/dme2-ezgif-com-gif-to-webp-converter.webp"
                          alt="git dme1"
                          className="image_2"
                        />
                        <p className="reference_text">DME - 2</p>
                      </div>
                    </div>
                  </div>
                  <div className="container_model">
                    <h1 className="subtittle">
                      RAMACHANDRAN ANALYSIS AND REFINE OF PROTEIN MODELS
                    </h1>
                    <p className="subparagrath">
                      We used the Ramachandran plot to validate that the
                      selected proteins maintained a proper tertiary structure
                      and could therefore be considered stable. To do this, we
                      analyzed the previously chosen models based on the
                      percentage of residues in favorable regions.
                    </p>
                    <p className="subparagrath">
                      AlphaFold 3 models that showed less than 90% of residues
                      in favorable regions were further refined using
                      GalaxyRefine. After refinement, a second Ramachandran
                      analysis was performed, which resulted in over 95% of
                      residues in favorable positions and over 98% in allowed
                      positions.
                    </p>
                    <p className="subparagrath">
                      This refinement step also altered the secondary structure
                      composition. For DME.1, the structure now presented 80%
                      alpha-helices, 15% turns, and 4.6% coils. For DME.2, the
                      composition became 23.8% beta-strands, 5% turns, and 70.6%
                      coils. This step significantly improved the accuracy and
                      reliability of the predicted models.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/figure-7.webp"
                      alt="figure 7"
                      className="figure_6"
                    />
                    <h5 className="reference_text">
                      Figure 7: Ramachandran plot of the multiepitope protein
                      DME1 before (A) - showing 88.4% of residues in favored
                      regions and 98.4% in allowed regions - and after refine
                      (B) - showing 97.4% of residues in favored regions and
                      99.5% in allowed regions.
                    </h5>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/figure-8.webp"
                      alt="figure 8"
                      className="figure_6"
                    />
                    <h5 className="reference_text">
                      Figure 8: Ramachandran plot of the multiepitope protein
                      DME2 before (A) - showing 80.4% of residues in favored
                      regions and 96.8% in allowed regions - and after refine
                      (B) - showing 95.7% of residues in favored regions and
                      99.6% in allowed regions.
                    </h5>
                  </div>
                  <div className="container_model">
                    <h1 className="subtittle">MOLECULAR DYNAMICS SIMULATION</h1>
                    <p className="subparagrath">
                      Molecular dynamics simulations were performed on the
                      Dengue multiepitope protein, DME1, using a 150 ns protocol
                      to evaluate its structural stability, flexibility, and
                      solvent accessibility for potential antibody interactions.
                      Analysis of the root mean square deviation (RMSD) of the
                      protein backbone indicated that DME1 did not maintain a
                      stable global fold. On the contrary, it reached a maximum
                      RMSD of 22.5 Å at around 30 ns and had an average value of
                      17.3 Å ± 2.66 throughout the simulation (figure 9A). These
                      results show that the DME1 protein underwent significant
                      changes from its initial structure, indicating high
                      flexibility that is confirmed by Analysis of the Root Mean
                      Square Fluctuation (RMSF). This result showed that the
                      protein had an average residue fluctuation of 9.3 Å. The
                      maximal fluctuations occurred at residues 28 and 138,
                      which correspond to glycine residues in the GGGDEGG
                      linker, reaching 21.3 Å and 16.7 Å, respectively (figure
                      9B), located in an unstructured region. Studies of the
                      radius of gyration (Rg) indicate that the protein became
                      more compact during the simulation, starting at a value
                      near 32.5 Å and ending around 17.0 Å. Overall, the radius
                      of gyration had an average value of 24.2 Å over the 150
                      ns, suggesting that the protein underwent a significant
                      structural collapse (figure 9C). Although these
                      fluctuation values are high, this local mobility may be
                      advantageous, as it could facilitate the exposure of
                      epitopes for antibody recognition. Finally, analysis of
                      the Solvent Accessible Surface Area (SASA) revealed that
                      15,611 Å² of the protein's surface is accessible to the
                      solvent. This indicates the potential for both solubility
                      and accessibility for antibody binding (figure 9D)
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/figure-9.webp"
                      alt="figure 9"
                      className="figure_9"
                    />
                    <h5 className="reference_text">
                      Figure 9: Molecular dynamics analysis from DME1 protein:
                      A) RMSD plot; B) RMSF plot; C) RG plot; D) SASA plot.
                    </h5>
                    <p className="subparagrath">
                      Based on the simulation results, a significant
                      contradiction emerged. The DME1 protein, in its initial
                      structure, is largely composed of alpha-helices (Figure
                      10A), which are secondary structures typically associated
                      with stability. Although the secondary structure remains
                      stable (Figure 10B), the high flexibility leads to
                      improper compaction due to the presence of apolar
                      cavities. These cavities, visible in the surface analysis
                      (Figure 11), hinder the formation of a folding nucleus.
                      This is further supported by the RMSD, Rg, and SASA plots,
                      which indicate that the protein decreases in size and
                      exposed surface area, showing a substantial difference
                      between the initial and final structures.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/fig10.svg"
                      alt="figure 10"
                      className="figure_10"
                    />
                    <h5 className="reference_text">
                      Figure 10: DME.1 protein AlphaFold 3 model (A), after
                      Molecular Dynamics simulation (B), and during an alignment
                      (C).
                    </h5>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/fig11.svg"
                      alt="figure 11"
                      className="figure_11"
                    />
                    <h5 className="reference_text">
                      Figure 11: DME.1 protein after Molecular Dynamics
                      simulation at four positions, showing apolar cavities.
                    </h5>
                    <p className="subparagrath">
                      Furthermore, a Ramachandran plot was generated to analyze
                      the final geometry of DME1 (Figure 12). The results showed
                      that, after the molecular dynamics simulation, the protein
                      adopted a structure of low quality, indicating that it did
                      not achieve a highly scored conformation, thus confirming
                      the prediction made by AlphaFold.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/figure-12.webp"
                      alt="figure 12"
                      className="figure_12"
                    />
                    <h5 className="reference_text">
                      Figure 12: Ramachandran plot DME.1 after molecular
                      dynamics simulation - showing 91.1% of residues were in
                      favored regions and 97.2% of residues were in allowed
                      regions.
                    </h5>
                    <p className="subparagrath">
                      Even so, the high flexibility of this protein suggests
                      that its epitopes can be exposed in an aqueous
                      environment, making it a promising candidate for detecting
                      anti-DENV antibodies. For this reason, in vitro analyses
                      of antibody capture are necessary.
                    </p>
                  </div>
                </div>
              </div>
            </Accordion>
          </div>
          <div>
            <h1 className="subtittle" id="CHICKME">
              ChickME
            </h1>
            <img
              src="https://static.igem.wiki/teams/5813/modeling/mascotes-chickme.svg"
              alt="chickme mascote"
              className="chickme_fluxograma"
            />
            <h1 className="subtittle">Overview</h1>
            <p className="subparagrath">
              To select the epitopes, an initial set of epitopes derived from
              the literature was used. After screening for a series of inclusion
              characteristics such as length, identity to other virus and
              antigenicity profile, a final set of 18 epitopes was selected for
              protein construction. Finally, molecular dynamics analysis of the
              CHIKME protein was performed to analyze the docking between the
              protein and the antibody.This process is visually illustrated in
              the following diagram.
            </p>
            <img
              src="https://static.igem.wiki/teams/5813/modeling/esquema-do-overview-da-chikme.svg"
              alt="chickme fluxograma"
              className="entrepreneurship_table"
            />
          </div>
          <div id="construction">
            <Accordion title="Construction and Analysis">
              <div className="image__tag">
                <div className="practices__banner">
                  <div className="container_model">
                    <h1 className="subtittle">
                      Epitope Screening and Selection
                    </h1>
                    <p className="subparagrath">
                      A screening pipeline was implemented to identify and
                      select epitopes from the CHIKV proteome with high
                      specificity and immunogenic potential. The initial epitope
                      pool comprised 34 sequences derived from literature, that
                      were believed to have high chances of presenting epitope
                      characteristics, and 247 predicted sequences from the
                      Immune Epitope Database (IEDB) (148 predicted by the
                      Kolaskar and Tongaonkar method and 99 by BepiPred-2.0).
                      Following the removal of duplicate sequences, removal of
                      sequences shorter than 10 amino acids, and sequences with
                      high cysteine content which could promote undesirable
                      disulfide bonding and protein aggregation, a final set of
                      18 epitopes was selected for further analysis to build the
                      CHIKME1 and CHIKME2 proteins. Incorporating updated tools
                      and new parameters to refine the final sequence selection,
                      we are based on the workflow established for CHIKME1 and
                      CHIKME2 to select the pipeline to CHIKME3, where the
                      initial candidate pool consisted of 99 epitopes sourced
                      from the IEDB.
                    </p>
                    <h1 className="subtittle">
                      Specificity Screening, Physicochemical parameters and
                      antigenicity profile
                    </h1>
                    <p className="subparagrath">
                      To ensure specificity for CHIKV, the sequence identity of
                      all 18 epitopes was analyzed against related viruses
                      (DENV, ZIKV, MAYV, RUBV, and YFV) using IEDB, prioritizing
                      the DENV and ZIKV, which share the same vector and
                      propagate in similar time periods. Epitopes with more than
                      60% similarity were excluded. Some epitopes with higher
                      identity were considered if they present good
                      physicochemical parameters that can help stabilize the
                      final construct. We constructed 03 proteins, CHIKME1-3.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/24.svg"
                      alt="chickme table1"
                      className="entrepreneurship_table"
                    />
                    <h5 className="reference_text">
                      Table 1. Selection of epitopes with identity lower to 60%
                      with DENV and ZIKV proteomes.
                    </h5>
                  </div>
                  <div className="container_model">
                    <p className="subparagrath">
                      After the first filtration, key physicochemical parameters
                      that included the instability index, isoelectric point
                      (pI), and GRAVY (Grand Average of Hydropathy) were
                      calculated using the ProtParam tool on the Expasy portal.
                      Epitopes with negative GRAVY values were prioritized to
                      enhance the solubility of the final protein which also can
                      increase the exposure of epitopes to the protein surface.
                      Finally, the immunogenic potential of the filtered
                      epitopes was predicted with VaxiJen v2.0, applying a
                      threshold score of {">"} 0.4 for a peptide to be
                      considered a probable antigen.
                    </p>
                    <p className="subparagrath">
                      From this process 8 epitopes were selected for the
                      assembly of the CHIKME1 and CHIKME2 models.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/25.svg"
                      alt="table chikme"
                      className="table_chikme"
                    />
                    <p className="reference_text">
                      Table 2. CHIKME1 and CHIKME 2 selected epitopes. Filtering
                      of epitopes by PI, gravy index and VaxiJen score.
                    </p>
                    <p className="subparagrath">
                      For CHIKME3, in addition to the immunogenic potential
                      prediction performed by VaxiJen v2.0, it was also
                      implemented the evaluation of the sequences potential as
                      B-cell epitopes through the Bepipred 2.0 method available
                      at the IEDB, using a threshold of 0.350, which gave a new
                      insight to filter the epitope pool even more, identifying
                      8 epitopes with strongest predicted binding potential for
                      the final CHIKME3 design.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/esquemas-model-wiki-20251007-224615-0000.svg"
                      alt="table_chickme2"
                      className="table_chickme_2"
                    />
                    <p className="reference_text">
                      Table 3. CHIKME3 selected epitopes. Filtering of epitopes
                      by PI, gravy index, Bepipred Score and VaxiJen score.
                    </p>
                    <h1 className="subtittle">
                      Constructs Assembly and design for cloning strategy
                    </h1>
                    <p className="subparagrath">
                      The approved epitopes were organized into the two model
                      strategies (CHIKME1 and CHIKME2). To connect epitopes,
                      GPGPG linkers were selected for their proven ability to
                      provide structural stability and flexibility while also
                      not interfering drastically with the physicochemical
                      parameters.
                    </p>
                    <p className="subparagrath">
                      While taking the epitopes individual parameters in
                      accountability by following the logic that if one epitope
                      has mostly favorable parameters but has one parameter out
                      of the curve, it can be compensated by another epitope
                      that has opposite characteristics in a way that can make
                      the overall protein data be mostly neutral. The epitopes
                      organization was made using two different logics: To
                      prioritize neighbouring epitopes with bigger antigenic
                      score (CHIKME1) and to prioritize neighbouring epitopes
                      that are found on the same protein of origin (CHIKME2).
                    </p>
                    <p className="subparagrath">
                      The CHIKME3 was assembled following the same established
                      design strategy of mirroring the epitope sequences with
                      their native order found on the CHIKV proteome, strategy
                      that showed better protein conformation and balance of
                      individual epitope properties.
                    </p>
                    <p className="subparagrath">
                      To facilitate downstream purification, a C-terminal 6xHis
                      tag was added to all constructs for purification via
                      Immobilized Metal Ion Affinity Chromatography (IMAC).
                      Furthermore, an N-terminal MGGS sequence was incorporated
                      to simplify the cloning process.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/14.svg"
                      alt="figura 1 chickme"
                      className="figure_chickme"
                    />
                    <p className="reference_text">
                      Figure 1: Protein sequence of mutiepitope proteins.
                      CHIKME1 (upper panel), CHIKME2 (middle panel), CHIKME3
                      (lower panel). Each epitope is written with a different
                      color while linkers are in yellow.
                    </p>
                  </div>
                  <div className="container_model">
                    <h1 className="subtittle">
                      PHYSICOCHEMICAL PARAMETERS ANALYSIS
                    </h1>
                    <p className="subparagrath">
                      The physicochemical parameters for the final constructs
                      were evaluated, which include molecular weight,
                      instability index, and isoelectric point, were calculated
                      using the ProtParam tool on the Expasy server (table 4).
                      Additionally, a Kyte & Doolittle hydropathy plot was
                      generated using ProtScale to evaluate the local
                      hydrophobicity profile across the multiepitope constructs
                      and also solubility of those proteins was verified in E.
                      coli, according to Query Sol calculation, presenting
                      values higher than 0.660 meaning that they are soluble
                      (figures 4, 5 and 6).
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/15.svg"
                      alt="figure 2"
                      className="figure_chickme"
                    />
                    <p className="reference_text">
                      Figure 2 A- Kyte & Doolittle hydropathy map and QuerySol
                      average solubility in comparison to E. coli. ChikME_1
                      (upper panel), ChikME_2 (middle panel, and ChikME_3 (lower
                      panel).
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/19.svg"
                      alt="table 4"
                      className="table_chickme_2"
                    />
                    <p className="reference_text">
                      Table 4: Physicochemical properties from multiepitope
                      peptides ChikME_1, ChikME_2, and ChikME_3.
                    </p>
                  </div>
                  <div className="container_model">
                    <h1 className="subtittle">Tertiary structure</h1>
                    <p className="subparagrath">
                      The tertiary structures of CHIKME1 and CHIKME2 were
                      predicted using AlphaFold 2 with aleatory seeds. The
                      resulting models were visualized and analyzed using the
                      PyMOL software to assess the overall protein conformation
                      in a neutral environment and to infer the relative
                      exposure of the incorporated epitopes. While the PyMOL
                      analyses were the same for the CHIKME3, the prediction of
                      the protein structure was performed by the updated
                      algorithm available at the Alphafold 3 server.
                    </p>
                    <div className="gif_chickme_container">
                      <div>
                        <img
                          src="https://static.igem.wiki/teams/5813/modeling/chikme1-ezgif-com-gif-to-webp-converter-1.webp"
                          alt="gif1"
                          className="gif_chickme"
                        />
                        <p className="reference_text">ChikMe 1</p>
                      </div>
                      <div>
                        <img
                          src="https://static.igem.wiki/teams/5813/modeling/chikme3-ezgif-com-gif-to-webp-converter-1.webp"
                          alt="gif1"
                          className="gif_chickme_3"
                        />
                        <p className="reference_text">ChikMe 3</p>
                      </div>
                      <div>
                        <img
                          src="https://static.igem.wiki/teams/5813/modeling/chikme2-ezgif-com-gif-to-webp-converter-1.webp"
                          alt="gif1"
                          className="gif_chickme"
                        />
                        <p className="reference_text">ChikMe 2</p>
                      </div>
                    </div>
                  </div>
                  <div className="container_model">
                    <h1 className="subtittle">
                      Validation of the protein model
                    </h1>
                    <p className="subparagrath">
                      The stereochemical quality of both predicted models was
                      validated using the Ramachandran plot analysis generated
                      by the MolProbity server. This analysis confirmed the
                      quality of the structures, with 97.98% of residues in
                      favoured regions for CHIKME1, 95.09% for CHIKME2 and
                      87.43% for CHIKME3 with also 9.29% of residues in allowed
                      regions.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/20.svg"
                      alt="figure 3"
                      className="figure_chickme"
                    />
                    <p className="reference_text">
                      Figure 3: Ramachandran plot of ChikME_1 protein before (A)
                      and after refinement (B), showing that 98.0% of residues
                      were in favored regions and 99.3% of residues were in
                      allowed regions; and 99.3% of residues were in favored
                      regions and 100.0% of residues were in allowed regions,
                      respectively.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/21.svg"
                      alt="figure 4"
                      className="figure_chickme"
                    />
                    <p className="reference_text">
                      Figure 4: Ramachandran plot of ChikME_2 protein before (A)
                      and after refinement (B), showing that 93.3% of residues
                      were in favored regions and 100% of residues were in
                      allowed regions; and 92.7% of residues were in favored
                      regions and 100.0% of residues were in allowed regions,
                      respectively.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/22.svg"
                      alt="figure 5"
                      className="figure_chickme"
                    />
                    <p className="reference_text">
                      Figure 5: Ramachandran plot of ChikME_3 protein before (A)
                      and after refinement (B), showing that 84.2% of residues
                      were in favored regions and 95.6% of residues were in
                      allowed regions; and 98.9% of residues were in favored
                      regions and 99.5% of residues were in allowed regions,
                      respectively
                    </p>
                  </div>
                  <div className="container_model">
                    <h1 className="subtittle">MOLECULAR DYNAMICS SIMULATION</h1>
                    <p className="subparagrath">
                      Molecular dynamics simulations were performed on the
                      Chikungunya multiepitope protein, ChikME_2, using a 150 ns
                      protocol to evaluate its structural stability,
                      flexibility, and solvent accessibility for potential
                      antibody interactions. Analysis of the root mean square
                      deviation (RMSD) of the protein backbone indicated that
                      ChikME_2 maintains a stable global fold around 25 ns of
                      simulation presenting a RMSD value near 17.0 Å, obtaining
                      an average value of 18.1 Å throughout the simulation
                      (figure 6A). These results show that the protein underwent
                      significant changes from its initial structure, indicating
                      flexibility in some residues such as number 160 from
                      6xHisTag terminal, which is confirmed by analysis of the
                      Root Mean Square Fluctuation (RMSF), presenting a value
                      55.0 Å (figure 6B). This parameter can be advantageous for
                      the construct proposed, giving exposure of epitopes,
                      facilitating the antibody detection. The radius of
                      gyration (Rg) from this protein indicates that it did not
                      change in size during the simulation, getting only an
                      expansion at 25 ns, presenting 21.0 Å (figure 6C).
                      Overall, an average value from Rg is 21.5 Å, facilitating
                      an exposure of 11,207 Å² of this protein, analysed by
                      Solvent Accessible Surface Area (SASA), figure 8. This
                      indicated the potential for both solubility and
                      accessibility for antibody binding (figure 6D).
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/23.svg"
                      alt="figure 6"
                      className="figure_chickme"
                    />
                    <p className="reference_text">
                      Figure 6: Molecular dynamics analysis from ChikME_2
                      protein: A) RMSD plot; B) RMSF plot; C) RG plot; D) SASA
                      plot.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/27-2.svg"
                      alt="figure 7"
                      className="figure_chickme"
                    />
                    <p className="reference_text">
                      Figure 7: ChikME_2 protein before (A), after Molecular
                      Dynamics simulation (B), and during an alignment (C).
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/28-2.svg"
                      alt="figure 8 "
                      className="figure_chickme"
                    />
                    <p className="reference_text">
                      Figure 8: ChikME_2 surface after molecular dynamics
                      simulation.
                    </p>
                    <p className="subparagrath">
                      Furthermore, a Ramachandran plot was generated to analyze
                      the final geometry of ChikME_2 (Figure 9). The results
                      showed that, after the molecular dynamics simulation, the
                      protein adopted a structure of high quality.
                    </p>
                    <img
                      src="https://static.igem.wiki/teams/5813/modeling/29-2.svg"
                      alt="figure 9"
                      className="figure_chickme"
                    />
                    <p className="reference_text">
                      Figure 9: Ramachandran plot of ChikME_3 protein before (A)
                      and after refinement (B), showing that 92.1% of residues
                      were in favored regions and 99.3% of residues were in
                      allowed regions
                    </p>
                  </div>
                </div>
              </div>
            </Accordion>
          </div>
          <div className="image__tag">
            <h1 className="subtittle" id="PANFLAVI">
              PANFLAVI
            </h1>
            <h1 className="subtittle">Overview</h1>
            <p className="subparagrath">
              Developing a multiepitope protein model to detect DENV and ZIKV,
              we used different modeling softwares. First, epitopes of different
              lengths for each virus were selected and tested in silico, for
              antigenicity and sequence identity with other arboviruses. Then,
              the most promising epitopes were selected and integrated using
              linkers, forming multiple models for protein. The multiepitope
              protein was then analyzed for physicochemical parameters,
              hydrophobicity and tertiary structure, which was validated by
              assesses using the Ramachandran plot. Finally, the models with the
              best predictions were selected and submitted to a molecular
              dynamics simulation, when observed that the protein stayed stable,
              with some flexibility and accessibility for a potential antibody
              binding.
            </p>
            <img
              src="https://static.igem.wiki/teams/5813/modeling/panflavi.svg"
              alt=""
              className="figure_1"
            />
          </div>
          <Accordion title="Construction and Analysis">
            <div className="practices__banner">
              <div className="container_model">
                <h1 className="subtittle">Epitope selection</h1>
                <p className="subparagrath">
                  Brazilian Zika and Dengue epitopes were selected from
                  Falconi-Agapito et al. (2021) and confirmed using the
                  sequences retrieved above. We used IEDB to analyze the
                  identity between previously selected epitopes and the
                  proteomes of DENV, yellow fever virus (YFV), and ZIKV. Those
                  epitopes with identity higher than 60% with YFV were excluded
                  (see table 1).
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/tab1-panp.svg"
                  alt="table 1"
                  className="figure_1"
                />
                <p className="reference_text">
                  Table 1. Selected epitopes based on their identity to YFV and
                  DENV
                </p>
                <div className="subtittle">Protein construction</div>
                <p className="h4_text">Protein design</p>
                <p className="subparagrath">
                  For the construction of the protein sequence, the selected
                  epitopes were randomly organized and linked using the linker
                  GPGPG, for glycine give flexibility to the protein and proline
                  a rigidity, GSGSG, for promoting flexibility and efficient
                  epitope presentation, and GGGDEGG, contributing to lowering
                  the isoelectric point (pI) of the protein.These two
                  characteristics allow flexibility to the protein without
                  collapsing its structure. At the N terminal the sequence MGGS
                  was added. M was added as the first aminoacid while the GGS
                  gives flexibility to the protein. Also a 6XHis-Tag was added
                  to the C-terminal to allow purification in Ni2+ - Sepharose,
                  and visualization in Western Blots. The protein sequence is
                  indicated in figure 1.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/fig1-panflav.svg"
                  alt="figure 1"
                  className="figure_1"
                />
                <p className="reference_text">
                  Figure 1: The final sequence is displayed with each epitope
                  colored each by a different color, linkers are in yellow,
                  start sequence in wheat and histag in white.
                </p>
                <h1 className="subtittle">
                  PHYSICOCHEMICAL PARAMETERS OF THE PROTEIN MODELS
                </h1>
                <p className="subparagrath">
                  We evaluated the instability index of each model to select
                  those considered stable, that is, those with an instability
                  index lower than 40. In addition, we also used the GRAVY score
                  to assess the average hydropathy of each protein sequence,
                  selecting the models that presented GRAVY values below the
                  threshold of 0. We also determine the protein isoelectric
                  point such as 7.87, near from pH of human sera. And also
                  verify its molecular weight as 15.7. The solubility from
                  Panflavi protein was determined based on Hidropathy Kyte &
                  Doolittle scores, that presented scores below 1.50 indicating
                  that several residues are hydrophilic, and analysis at
                  QuerySol, that presented a score 0.567, suggesting that the
                  protein is soluble.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/fig2-panflav.svg"
                  alt="figure 2"
                  className="figure_1"
                />
                <p className="reference_text">
                  Figure 2: Kyte & Doolittle hydropathy map of Panflavi (A);
                  QuerySol Panflavi average solubility in comparison to E. coli
                  (B).
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/tab2-panp.svg"
                  alt="table 2"
                  className="figure_1"
                />
                <h1 className="subtittle">
                  Protein tertiary structure: AlphaFold 3
                </h1>
                <p className="subparagrath">
                  We used AlphaFold 3 to generate predicted tertiary structure
                  models for the Panflavi protein constructs. Using the "seed"
                  option, we individually selected the first six seeds, one at a
                  time. This process generated multiple models, from which we
                  chose the one with the highest score, as it was considered the
                  most likely to be an accurate representation of the real-world
                  structure. The selected model's secondary structure was
                  composed of 19.7% alpha-helices, 35.4% turns, 28.6%
                  beta-strands, and 16.3% coils. This detailed structural
                  information provides a solid foundation for further analysis
                  of the protein's function and stability.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/panflavi-ezgif-com-gif-to-webp-converter.webp"
                  alt="gif"
                  className="figure_1"
                  style={{ padding: "10%" }}
                />
                <h1 className="subtittle">
                  RAMACHANDRAN ANALYSIS AND REFINE OF PROTEIN MODELS
                </h1>
                <p className="subparagrath">
                  We used the Ramachandran plot to analyze the models' geometry
                  and validate that the selected protein maintained a proper
                  tertiary structure. This involved assessing the percentage of
                  residues in favorable and allowed regions.
                </p>
                <p className="subparagrath">
                  The AlphaFold 3 models, which initially showed 93.1% of
                  residues in allowed regions (figure 3A), were then refined
                  using GalaxyRefine. After this refinement, a subsequent
                  Ramachandran analysis was performed. This new analysis showed
                  a significant improvement, with 100% of residues now in
                  allowed positions (figure 3B).
                </p>
                <p className="subparagrath">
                  The refinement also resulted in modifications to the secondary
                  structure of the model. The new composition was 21%
                  alpha-helices, 29% beta-strands, 21% turns, and 24% coils.
                  This crucial step improved the accuracy of the predicted
                  models and ensured higher reliability in our structural
                  predictions.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/fig3-panp.svg"
                  alt="figure 3"
                  className="figure_1"
                />
                <p className="reference_text">
                  Figure 3: Ramachandran plots of Alphafold 3 model showing that
                  79.3% of residues were in favored regions and 93.1% of
                  residues were in allowed regions (A); and Galaxy Refine model
                  showing that 98.6% of residues were in favored regions and
                  100.0%of residues were in allowed regions (B).
                </p>
                <h1 className="subtittle">MOLECULAR DYNAMICS SIMULATION</h1>
                <p className="subparagrath">
                  Molecular dynamics simulations were performed on the
                  Flaviviruses Dengue and Zika multiepitope protein, named
                  Panflavi, using a 150 ns protocol to evaluate its structural
                  stability, flexibility, and solvent accessibility for
                  potential antibody interactions. Analysis of the root mean
                  square deviation (RMSD) of the protein backbone indicated that
                  Panflavi maintained a stable global fold throughout the
                  simulation at approximately 6.8 A ± 0.843871. The results
                  indicate its stability after 100 ns, that is when the protein
                  obtains a constant RMSD approximately 7.0 A (Figure 4A and 5).
                  Studies of the radius of gyration (Rg) further confirmed the
                  stability of the protein, with variations at the size of
                  structure protein of near 16.5 Å ± 0.315 over 150 ns,
                  suggesting that the protein remains compact and structurally
                  robust (Figure 4C). Analysis of root mean square fluctuation
                  (RMSF) showed average residue fluctuations of 3.06 Å ± 1.79,
                  with maximal fluctuations at the N- and C-terminal regions
                  reaching 12.0 Å (Figure 4B). This pattern is commonly observed
                  in proteins, as terminal residues are less constrained and
                  more flexible, providing local mobility that may facilitate
                  epitope exposure. And a Solvent Accessible Surface Area (SASA)
                  analysis revealed that 10,4 Å² ± 1.62 of the protein surface
                  is accessible to solvent (Figure 4D and 6), indicating both
                  solubility and potential accessibility for antibody binding.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/fig4-panp.svg"
                  alt="figure 4"
                  className="figure_1"
                  style={{ alignSelf: "center" }}
                />
                <p className="reference_text">
                  Figure 4: Molecular dynamics analysis from Panflavi protein:
                  A) RMSD plot; B) RMSF plot; C) RG plot; D) SASA plot.
                </p>
                <p className="subparagrath">
                  Furthermore, after molecular dynamics simulation we observed
                  small modifications at structure, besides a higher quality of
                  model geometry was analysed by plot Ramachandran, that showed
                  100.0% of residues were in allowed regions (figure 7),
                  indicating a relaxed model with less energy compared to the
                  AlphaFold's.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/fig5-panp.svg"
                  alt="figure 5"
                  className="figure_1"
                  style={{ alignSelf: "center" }}
                />
                <p className="reference_text">
                  Figure 5: Panflavi protein before (A), after Molecular
                  Dynamics simulation (B), and during an alignment (C).
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/fig6-panp.svg"
                  alt="figure 6"
                  className="figure_1"
                  style={{ alignSelf: "center" }}
                />
                <p className="reference_text">
                  Figure 6: Panflavi surface after molecular dynamics
                  simulation.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/modeling/fig7-panp.svg"
                  alt="figure 7"
                  className="figure_1"
                  style={{ alignSelf: "center" }}
                />
                <p className="reference_text">
                  Figure 7: Ramachandran plot after MD simulation, showing that
                  97.1% of residues were in favored regions and 100.0% of
                  residues were in allowed regions.
                </p>
                <p className="subparagrath"></p>
                Overall, these results suggest that Panflavi combines a stable
                global fold with flexible regions at the termini, allowing key
                epitopes to be exposed. The balance between structural stability
                and localized flexibility supports the potential of protein as a
                diagnostic probe, as it maintains its overall fold while
                presenting accessible antigenic regions suitable for antibody
                recognition.
              </div>
            </div>
          </Accordion>
          <p className="subparagrath">Bibliografia:</p>
          <p className="subparagrath">
            AHMED, Mustapha Carab; CREHUET, Ramon; LINDORFF-LARSEN, Kresten.
            Computing, analyzing, and comparing the radius of gyration and
            hydrodynamic radius in conformational ensembles of intrinsically
            disordered proteins. In: Intrinsically disordered proteins: methods
            and protocols. New York, NY: Springer US, 2020. p. 429-445.
          </p>
          <p className="subparagrath">
            Amrun S.N., Yee W.X., Abu Bakar F., Lee B., Kam Y.W., Lum F.M., et
            al. Novel differential linear B-cell epitopes to identify Zika and
            dengue virus infections in patients. Clin Transl Immunology.
            2019;8:e1066.
          </p>
          <p className="subparagrath">
            AnandaRao R., Swaminathan S., Fernando S., Jana A.M., Khanna N. A
            custom designed recombinant multiepitope protein as a dengue
            diagnostic reagent. Protein Expr Purif. 2005;41:136-47.
          </p>
          <p className="subparagrath">
            BINER, Daniel W.; GROSCH, Jason S.; ORTOLEVA, Peter J. B-cell
            epitope discovery: The first protein flexibility-based
            algorithm–Zika virus conserved epitope demonstration. Plos one, v.
            18, n. 3, p. e0262321, 2023.
          </p>
          <p className="subparagrath">
            Bui H. H,Sidney J, Li W, Fusseder N, Sette A., 2007. Development of
            an epitope conservancy analysis tool to facilitate the design of
            epitope-based diagnostics and vaccines. BMC Bioinformatics 8(1):361.
          </p>
          <p className="subparagrath">
            Daniel R. Roe and Thomas E. Cheatham, III, "PTRAJ and CPPTRAJ:
            Software for Processing and Analysis of Molecular Dynamics
            Trajectory Data". J. Chem. Theory Comput., 2013, 9 (7), pp
            3084-3095.
          </p>
          <p className="subparagrath">
            DA FONSECA, Aluísio Marques et al. Screening of potential inhibitors
            targeting the main protease structure of SARS-CoV-2 via molecular
            docking, and approach with molecular dynamics, RMSD, RMSF, H-bond,
            SASA and MMGBSA. Molecular Biotechnology, v. 66, n. 8, p. 1919-1933,
            2024.
          </p>

          <p className="subparagrath">
            Desta, I.T., Kotelnikov, S., Jones, G. et al. The ClusPro AbEMap web
            server for the prediction of antibody epitopes. Nat Protoc 18,
            1814–1840 (2023). https://doi.org/10.1038/s41596-023-00826-7
          </p>
          <p className="subparagrath">
            Falconi-Agapito F, Kerkhof K, Merino X, Michiels J, Van Esbroeck M,
            Bartholomeeusen K, Talledo M and Ariën KK (2021) Temporal Evolution
            of the Antibody Diversity Against Arboviral Peptides in Dengue
            Infected Individuals. New Proposed Title: Dynamics of the Magnitude,
            Breadth and Depth of the Antibody Response at Epitope Level
            Following Dengue Infection. Front. Immunol. 12:686691. doi:
            10.3389/fimmu.2021.686691
          </p>
          <p className="subparagrath">
            Falsafi-Zadeh S, Karimi Z, Galehdari H. VMD DisRg: New User-Friendly
            Implement for calculation distance and radius of gyration in VMD
            program. Bioinformation. 2012;8(7):341-3. doi:
            10.6026/97320630008341. Epub 2012 Apr 13. PMID: 22553393; PMCID:
            PMC3338980.
          </p>
          <p className="subparagrath">
            Hakami, M.A. An immunoinformatics and structural vaccinology
            approach to design a novel and potent multi-epitope base vaccine
            targeting Zika virus. BMC Chemistry 18, 31 (2024).
            https://doi.org/10.1186/s13065-024-01132-3
          </p>
          <p className="subparagrath">
            Kam, Yiu-Wing et al. “ZIKV-Specific NS1 Epitopes as Serological
            Markers of Acute Zika Virus Infection.” The Journal of infectious
            diseases vol. 220,2 (2019): 203-212. doi:10.1093/infdis/jiz092
          </p>
          <p className="subparagrath">
            Lee, Hee-Jung et al. “Identification of peptide based B-cell
            epitopes in Zika virus NS1.” Biochemical and biophysical research
            communications vol. 505,4 (2018): 1010-1014.
            doi:10.1016/j.bbrc.2018.10.024
          </p>
          <p className="subparagrath">
            López-Contreras, L., Hernández-Ramírez, V.I., Herrera-Martínez, M.
            et al. Structural and functional characterization of the divergent
            Entamoeba Src using Src inhibitor-1. Parasites Vectors 10, 500
            (2017). https://doi.org/10.1186/s13071-017-2461-5
          </p>
          <p className="subparagrath">
            Lopes-Luz, Leonardo et al. “Dengue and Zika virus multi-epitope
            antigen expression in insect cells.” Molecular biology reports vol.
            47,10 (2020): 7333-7340. doi:10.1007/s11033-020-05772-1
          </p>
          <p className="subparagrath">
            Rao R.A., Swaminathan S., Fernando S., Jana A.M., Khanna N.
            Recombinant multiepitope protein for early detection of dengue
            infections. Clin Vaccine Immunol. 2006;13:59-67.
          </p>
          <p className="subparagrath">
            REVA, Boris A.; FINKELSTEIN, Alexei V.; SKOLNICK, Jeffrey. What is
            the probability of a chance prediction of a protein structure with
            an rmsd of 6 å?. Folding and Design, v. 3, n. 2, p. 141-147, 1998.
          </p>
          <p className="subparagrath">
            SARGSYAN, Karen; GRAUFFEL, Cédric; LIM, Carmay. How molecular size
            impacts RMSD applications in molecular dynamics simulations. Journal
            of chemical theory and computation, v. 13, n. 4, p. 1518-1524, 2017.
          </p>
          <p className="subparagrath">
            Sarvmeili, J., Baghban Kohnehrouz, B., Gholizadeh, A. et al.
            Immunoinformatics design of a structural proteins driven
            multi-epitope candidate vaccine against different SARS-CoV-2
            variants based on fynomer. Sci Rep 14, 10297 (2024).
            https://doi.org/10.1038/s41598-024-61025-2
          </p>
        </article>

        <aside className="sidebar">
          <ul>
            <li>
              <a href="#overview" className="sumario">
                Overview
              </a>
            </li>
            <li>
              <a href="#background-information" className="sumario">
                Backgorund Information
              </a>
            </li>
            <li>
              <a href="#zme" className="sumario">
                ZME
              </a>
            </li>
            <li>
              <a href="#dme" className="sumario">
                DME
              </a>
            </li>
            <li>
              <a href="#CHICKME" className="sumario">
                CHICKME
              </a>
            </li>
            <li>
              <a href="#PANFLAVI" className="sumario">
                PANFLAVI
              </a>
            </li>
          </ul>
        </aside>
      </section>
      <div className="liners"></div>
    </>
  );
}
