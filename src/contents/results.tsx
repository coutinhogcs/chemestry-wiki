import { Accordion } from "../components_screens/accordion";

export function Results() {
  return (
    <>
      <div className="results_banner_container">
        <img
          src="https://static.igem.wiki/teams/5813/results/project-description-1.svg"
          alt="results banner"
          className="results_banner"
        />
      </div>

      <section className="content__grid">
        <article className="content">
          <div className="description_container">
            <div>
              <h1 className="title__education" id="Abstract">
                Abstract
              </h1>
              <p className="paragraph__education">
                Our aim is to diagnose Dengue, Zika and Chikungunya disease,
                with high sensitivity and sensibility, with no cross reaction
                between them. To address this challenge, we designed synthetic
                multiepitope proteins based on key regions of Dengue and Zika.
                We also built a multiepitope protein capable of recognizing both
                Zika and Dengue to be used as a control in ELISA tests, named
                Panflavi. Multiepitope proteins allow the fine selection of
                unique epitopes for each virus. Epitope selection focused on
                sequences from the structural envelope protein and
                non-structural protein NS1, chosen for their immunological
                relevance. After choosing unique epitopes and building a
                synthetic protein, the physicochemical properties and
                bioinformatic tools such as AlphaFold2 and molecular dynamics,
                guided structural prediction. After this, the proteins were
                filtered for those having a best structural prediction and
                selected for expression. To express the Dengue and Zika
                proteins, the corresponding gene was codon-optimized for E coli
                and cloned into pET-28a+ plasmids that contained a C-terminal
                His-tag coding region. E coli was transformed with this plasmid
                and the proteins expressed in Escherichia coli BL21(DE3). The
                best temperature and IPTG concentration for expression was
                tested and the recombinant proteins were purified through nickel
                affinity chromatography, yielding highly enriched fractions.
                Expression and solubility were verified by SDS-PAGE and Western
                blot, confirming the successful purification of the target
                proteins. Finally, immunological validation for Dengue and Zika
                proteins was performed through ELISA assays. These demonstrated
                that the proteins were specifically recognized by antibodies
                against each virus, and cross-reaction was evaluated.
                Altogether, our strategy provides a strong foundation for the
                development of accurate, reliable, and accessible diagnostic
                tools for arboviral diseases.
              </p>
            </div>
          </div>
          <div>
            <div id="Modeling_of_Proteins">
              <Accordion title="Modeling of Proteins" >
                <p className="paragraph__education">
                  In this project we modelled the following multiepitope proteins:
                  One for detection of Zika ; two for Dengue detection, three for
                  Chikungunya, and one for detection of both Zika and Dengue. The
                  results and analysis of each protein is shown in the modelling
                  page.
                </p>
                <p className="ancor__education">
                  Please refer to this page to know more about our multiepitope
                  proteins:{" "}
                  <a href="https://2025.igem.wiki/rio-ufrj-brazil/model">
                    [link]
                  </a>{" "}
                </p>
                <p className="paragraph__education">
                  As a preview the structure predicted by Alpha fold 3 is shown
                  below (Fig. 1 )
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/results/resultados-igem.svg"
                  alt="Alpha fold structure prediction for Zika protein"
                  className="results__image"
                />
                <p className="font__text__last">
                  Figure 1: Tertiary structure models of each chosen protein
                  model: A) DME1; B) DME.2; C) ZME; D) ChikME_1; E) ChikME_2; F)
                  ChikME_3; G) Panflavi.
                </p>
              </Accordion>
            </div>
          </div>

          <div>
            <div id="Transformation_and_Expression_of_Multiepitope_Proteins">
              <Accordion
                title="Transformation and Expression of Multiepitope Proteins"
              
              >
                <h1
                  className="spreading__container__text"
                  id="Plasmid_Construction_and_transformation"
                >
                  Plasmid Construction and transformation
                </h1>
                <p className="paragraph__education">
                  After modeling multiepitope proteins, sequences were
                  codon-optimized for Escherichia coli using the GenScript or
                  Benchlin codon optimization tool. Nco1 and BamH1 restriction
                  sites were added to the N- and C-termini of DMEs, ZME, and
                  Panflavi proteins for cloning into pET-28a(+) plasmid,
                  respectively, using a lac promoter, T7 promoter, and RBS to
                  expression. Also, a C-terminal 6xHis-tag, facilitating
                  purification through affinity chromatography, was added.
                  Internal restriction sites NcoI, BamH, EcoRI, XbaI, Psti and
                  SpeI were removed to maintain BioBrick compatibility, allowing
                  modular use in other iGEM synthetic biology projects. The DNA
                  sequence for multiepitope proteins DME.1, DME.2, ZME and
                  Panflavi, , is described in part numbers BBa_258NBCOC,
                  BBa_25AW6G3C, BBa_25VNJRC2, BBa_2591AN36, BBa_253ZGPIT,
                  BBa_25FU3E5F, and BBa_25SEFPOQ, respectively. The plasmids were
                  synthesized by GenScript. After the design and construction of
                  the genes encoding the multiepitope proteins for Dengue virus
                  (DME.1 and DME.2), Zika virus (ZME) and both viruses (Panflavi),
                  detection, the plasmids were introduced into E. coli DH5-alpha
                  for plasmid propagation or into the BL21(DE3) strain for protein
                  expression, using the heat-shock transformation method. The
                  transformed bacteria were plated on selective medium (kanamycin
                  selection), allowing colony formation exclusively from cells
                  that had incorporated the plasmid of interest. All
                  transformations were fruitful.
                </p>
                <div className="image">
                  <img
                    src="https://static.igem.wiki/teams/5813/results/resultados-igem-1.svg"
                    alt="plasmid"
                    className="results__image_1"
                  />
                  <img
                    src="https://static.igem.wiki/teams/5813/results/resultados-igem-2.svg"
                    alt="plasmid"
                    className="results__image_2"
                  />
                  <img
                    src="https://static.igem.wiki/teams/5813/results/resultados-igem-3.svg"
                    alt="plasmid"
                    className="results__image_3"
                  />
                  <img
                    src="https://static.igem.wiki/teams/5813/results/resultados-igem-4.svg"
                    alt="plasmid"
                    className="results__image_4"
                  />
                </div>
                <p className="font__text__last">
                  Figure 2: Benchling designed plasmids for multiepitope proteins.
                  (A) DME.1, (B) DME.2, (C) PANFLAVI, (D) ZME.
                </p>
                <h1
                  className="spreading__container__text"
                  id="Multiepitope_Protein_Expression"
                >
                  Multiepitope Protein Expression
                </h1>
                <p className="paragraph__education">
                  To express the proteins selected transformed colonies were
                  cultured in liquid Luria-Bertani (LB) medium plus kanamycin
                  under constant agitation (120 rpm) at 37 °C. Bacterial growth
                  was monitored spectrophotometrically until the culture reached
                  an optical density (OD₆₀₀) between 0.7 and 1.0. At this stage,
                  protein expression was induced with 1 mM IPTG (isopropyl
                  β-D-1-thiogalactopyranoside). We did two different expression
                  experiments. One inducing at 37°C and another at 25°C, both for
                  4 hours. Following induction, cells were collected and lysed by
                  ultrasonication on ice, using controlled pulses of approximately
                  in 10 s on/ 30 s off cycles, totaling 4 minutes of sonication.
                  The lysate was clarified by ultracentrifugation yielding a
                  supernatant enriched in recombinant proteins for subsequent
                  purification steps. The presence and expected size of the
                  expressed proteins were confirmed by sodium dodecyl
                  sulfate–polyacrylamide gel electrophoresis (SDS-PAGE) and then
                  revealed with anti-his tag antibody in Western Blots. In ZME
                  experiments, we could observe a band corresponding to the
                  multiepitope protein with a molecular weight of approximately 54
                  kDa in the soluble fraction.
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/results/resultados-igem-5.svg"
                    alt="plasmid"
                    className="results__image_5"
                  />
                </div>
                <p className="font__text__last">
                  Figure 3: Confirmation of ZME protein expression through
                  molecular weight analysis. ZME electrophoresis gel after
                  induction (4 h) with 1 mM IPTG; NI (Not Induced); 2 h/4 h:
                  Induction times with IPTG; P (Lysis pellet resuspended); S
                  (Lysis supernatant); MW (Molecular weight marker); TL (Total
                  lysate).
                </p>
                <p className="paragraph__education">
                  The expected weight for ZME is 15 kDa. After expression, the gel
                  can confirm that the protein is mainly in the supernatant.
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/results/fotos-dos-g-is-com-legenda.svg"
                    alt="gel"
                    className="results__image_6"
                  />
                </div>
                <p className="font__text__last">
                  Figure 5: Confirmation DME1 protein expression through molecular
                  weight analysis and immunodetection. (A) DME1 electrophoresis
                  gel after induction (4 h) with 1 mM IPTG. (B) Western blot using
                  a monoclonal anti-mouse 6x-His-Tag antibody (Invitrogen)
                  1:20,000 and a monoclonal anti-body mouse Igg 1:6,000; NI (Not
                  Induced); 2 h/4 h: Induction times with IPTG; P (Lysis pellet
                  resuspended); S (Lysis supernatant); MW (Molecular weight
                  marker); TL (Total lysate). (A) 4 µL of molecular weight and 15
                  µL of samples + 8 µL of loading buffer 3X and 1 µL of DTT were
                  added to the remaining wells. (B) 4 µL of molecular weight and 7
                  µL of samples + 8 µL of loading buffer 3X and 1 µL of DTT were
                  added to the remaining wells.
                </p>
                <p className="paragraph__education">
                  The electrophoresis results showed strong bands in both total
                  lysate and pellet fractions after 4h IPTG induction, while the
                  supernatant displayed a clearly expressed band. In the
                  non-induced sample, only a faint band was visible. Western blot
                  analysis confirmed this expression pattern. However, the total
                  lysate and pellet fractions also displayed additional bands at
                  different molecular weights, suggesting the presence of dimers
                  or other aggregated forms of the protein. We observed bands of
                  approximately a little less than 25 kDa, consistent with the
                  weight of DME1 which is approximately 21 kDa.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/results/fotos-dos-g-is-com-legenda-1.svg"
                  alt="gel"
                  className="results__image"
                />
                <p className="font__text__last">
                  Figure 6: Confirmation DME2 protein expression through molecular
                  weight analysis and immunodetection. (A) DME2 electrophoresis
                  gel after induction (4 h) with 1 mM IPTG. (B) Western blot using
                  a monoclonal anti-mouse 6x-His-Tag antibody (Invitrogen)
                  1:20,000 and a monoclonal anti-body mouse Igg 1:20,000 ; NI (Not
                  Induced); 2 h/4 h: Induction times with IPTG; P (Lysis pellet
                  resuspended); S (Lysis supernatant); MW (Molecular weight
                  marker); TL (Total lysate). (A) 4 µL of molecular weight and 15
                  µL of samples + 8 µL of loading buffer 3X and 1 µL of DTT were
                  added to the remaining wells. (B) 4 µL of molecular weight and 7
                  µL of samples + 8 µL of loading buffer 3X and 1 µL of DTT were
                  added to the remaining wells.
                </p>
                <p className="paragraph__education">
                  We observed bands of approximately a little less than 35 kDa,
                  consistent with the weight of DME2. In both DME1 and DME2 gels,
                  we observed the band of interest in the uninduced and molecular
                  weight ranges, indicating that there was leakage into these
                  wells when the samples were applied to the gel. Furthermore,
                  most of the protein was in the pellet, with little in the
                  supernatant, which was confirmed by Western blot analysis.
                  Therefore, to improve the expression temperature, we reduced it
                  from 37°C to 25°C, hoping to increase protein solubility.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/results/fotos-dos-g-is-com-legenda-2.svg"
                  alt="gel"
                  className="results__image"
                />
                <p className="font__text__last">
                  Figure 7: Confirmation Panflavi protein expression through
                  molecular weight analysis and immunodetection. (A) Panflavi
                  electrophoresis gel after induction (4 h) with 1 mM IPTG. (B)
                  Western blot using a monoclonal anti-mouse 6x-His-Tag antibody
                  (Invitrogen) 1:20,000 and a monoclonal anti-body mouse Igg
                  1:6,000; NI (Not Induced); 2 h/4 h: Induction times with IPTG; P
                  (Lysis pellet resuspended); S (Lysis supernatant); MW (Molecular
                  weight marker); TL (Total lysate). (A) 4 µL of molecular weight
                  and 15 µL of samples + 8 µL of loading buffer 3X and 1 µL of DTT
                  were added to the remaining wells. (B) 4 µL of molecular weight
                  and 7 µL of samples + 8 µL of loading buffer 3X and 1 µL of DTT
                  were added to the remaining wells.
                </p>
                <p className="paragraph__education">
                  We observed bands of approximately 15 kDa, which corresponds to
                  the expected weight of Panflavi. However, we also observed a
                  good amount of protein in the pellet.
                </p>
                <p className="paragraph__education">
                  The electrophoresis results show that the proteins DME1 and
                  PANFLAVI are predominantly located in the pellet after cell
                  lysis, with bands around their weights appearing much more
                  intense in the pellet lanes than in those corresponding to the
                  supernatant. This pattern indicates that, although these
                  proteins are being expressed, most of them are present in an
                  insoluble form, likely aggregated in inclusion bodies rather
                  than dissolved in the soluble fraction. Based on these results,
                  the group intends to adjust some expression conditions to
                  increase protein solubility. One strategy is to reduce the IPTG
                  concentration from 1 mM to lower values, such as 0.5 mM, which
                  tends to decrease the rate of protein synthesis and,
                  consequently, reduce aggregate formation, thereby increasing the
                  soluble fraction. Additionally, lowering the induction
                  temperature from 37°C to 25 °C can significantly improve
                  solubility, as it slows down translation and provides more time
                  for proteins to properly fold during expression. Another
                  approach under consideration is the use of chaotropic agents,
                  such as urea, applied after cell lysis to solubilize the pellet
                  by disrupting interactions within aggregates and aiding in the
                  recovery of functional protein from inclusion bodies. In
                  contrast to the behavior observed for DME1 and PANFLAVI, the
                  proteins DME2 (~35 kDa) and ZME (~15 kDa) exhibits a positive
                  solubility profile: a strong band is present in the supernatant,
                  and no visible signal is detected in the pellet, suggesting that
                  this protein was expressed and folded correctly under the same
                  experimental conditions. This result serves as an internal
                  control, demonstrating that the applied protocol is capable of
                  producing soluble proteins when the target sequence is
                  compatible with the expression conditions.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/results/fotos-dos-g-is-com-legenda-3.svg"
                  alt="gel"
                  className="results__image"
                />
                <p className="font__text__last">
                  Figure 8: Electrophoresis gel after induction (4 h) with 1 mM
                  IPTG. NI (Not Induced); 2 h/4 h: Induction times with IPTG at
                  25°C; P (Lysis pellet resuspended); S (Lysis supernatant); MW
                  (Molecular weight marker). 4 µL of molecular weight and 15 µL of
                  samples + 6 µL of loading buffer 3X + 1 µL of DTT were added to
                  the other wells. The arrow indicates the expected protein weight
                  range.
                </p>
                <p className="paragraph__education">
                  Even reducing the temperature, a large part of the DME1 and
                  Panflavi proteins remained in the pellet, however DME2 had a
                  considerable fraction in the supernatant. However, the proteins
                  were not fully soluble, as the pellet was enriched with these
                  proteins. We must try other conditions of expression, such as
                  reducing IPTG concentration, temperature or adding UREA to the
                  pellet to obtain soluble proteins.
                </p>
              </Accordion>
            </div>
          </div>
          <div>
            <div  id="Multiepitope_Protein_Purification">
              <Accordion
                title="Multiepitope Protein Purification"
              
              >
                <p className="paragraph__education">
                  To obtain pure fractions of our multiepitope proteins, we
                  employed affinity chromatography, a method that takes advantage
                  of the engineered histidine tag (His-tag) fused to each
                  construct. The His-tag acts like a molecular “handle”, allowing
                  the proteins to selectively bind to a nickel-based resin inside
                  the chromatography column. While cellular proteins and other
                  impurities are washed away, the target proteins remain bound to
                  the resin. The final step of the process involved carefully
                  releasing the bound proteins by introducing imidazole, a
                  molecule that competes with the histidine residues for nickel
                  binding. This strategy resulted in the recovery of highly
                  enriched fractions of the recombinant proteins, with purity
                  levels suitable for downstream analyses such as electrophoresis,
                  immunoblotting, and immunoassays. Through this approach, we not
                  only confirmed the successful expression of our proteins but
                  also obtained them in sufficient quality and quantity to
                  validate their potential as diagnostic tools.
                </p>
                <p className="paragraph__education">
                  During the process, the chromatogram revealed elution peaks
                  corresponding to unbound proteins, impurities removed during
                  washing steps, and the main peak of the target protein. Final
                  elution was achieved with increasing concentrations of
                  imidazole, which competes with histidine for binding to nickel,
                  thereby releasing the purified protein.
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/results/fotos-dos-g-is-com-legenda-8.svg"
                    alt="chromatogram"
                    className="big_images"
                  />
                </div>
                <p className="font__text__last">
                  Figure 9: Chromatogram of the purification process. The graph
                  illustrates the relationship between purification time, the
                  imidazole concentration used for elution, and the peaks
                  corresponding to the target protein (blue line), highlighting
                  the washing and elution steps during affinity chromatography. (
                  gráfico da purificação das outras proteinas )
                </p>
                <p className="paragraph__education">
                  This process resulted in a highly pure product, suitable for
                  further analyses and specificity testing in arbovirus
                  diagnostics. The immunoassays aimed to confirm whether the
                  multiepitope proteins of Dengue virus (DENV), Zika virus (ZIKV)
                  and PANFLAVI were specifically recognized by anti-Dengue and
                  anti-Zika antibodies, and to assess potential
                  cross-reactivities.
                </p>
                <p className="paragraph__education">
                  For this purpose, Western blot assays were performed using
                  different dilutions of non-induced samples, samples induced for
                  0 h and 4 h (lysis without urea), and eluates obtained from
                  purification, in order to avoid signal saturation. A monoclonal
                  anti-mouse 6x-His-Tag antibody (Invitrogen) was used at a
                  1:20,000 dilution, and an HRP-conjugated anti-mouse secondary
                  antibody was used at a 1:5,000 dilution.
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/results/fotos-dos-g-is-com-legenda-4.svg"
                    alt="SDS-PAGE and Western blot analysis"
                    className="big_images"
                  />
                </div>
                <p className="font__text__last">
                  Figure 10: Purification results of recombinant proteins analyzed
                  by SDS-PAGE. (A) ZME purification profile showing fractions
                  collected from affinity chromatography. (B) Detection of
                  purified ZME by Western blot using a monoclonal anti-mouse
                  6x-His-Tag antibody (Invitrogen) and an HRP-conjugated
                  anti-mouse secondary antibody.
                </p>
                <p className="paragraph__education">
                  After the gel analysis, a band of approximately 15 kDa
                  corresponding to the multiepitope ZME protein was observed,
                  demonstrating its ability to efficiently bind to the HisTrap
                  column. This result highlights not only the efficiency of the
                  plasmid construction, with the expression of the protein
                  containing a functional histidine tag, but also its proper
                  solubility and the minimal conformation required to interact
                  with the nickel resin during affinity chromatography.
                </p>
                <p className="paragraph__education">
                  On the other hand, the DME1 and PANFLAVI proteins, as previously
                  indicated in the expression analyses, exhibited low solubility,
                  which significantly reduced the amount available in the soluble
                  fraction and consequently compromised the efficiency of the
                  purification process. This limitation underscores the close
                  relationship between the solubility state of proteins during the
                  expression stage and the success of the chromatographic process,
                  and also indicates the need for optimization of induction and
                  expression conditions to enable their purification in adequate
                  yields and subsequent application in immunological assays.
                </p>
                <p className="paragraph__education">
                  Only DME2 was purified; DME1 and Panflavi were not, as they were
                  in the pellet. Up until the time of writing the report, there
                  was no time to re-express them in order to obtain a greater
                  fraction in the supernatant and then proceed with purification.
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/results/fotos-dos-g-is-com-legenda-5.svg"
                    alt="DME2 purification analysis"
                    className="big_images"
                  />
                </div>
                <p className="font__text__last">
                  Figure 11: Purification analysis of DME2 proteins with imidazole
                  elution gradient by 15% SDS-PAGE.400 mM imidazole, MW (molecular
                  weight). 4 µL of molecular weight and 15 µL of samples.
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/results/fotos-dos-g-is-com-legenda-6.svg"
                    alt="DME purification analysis with imidazole elution gradient"
                    className="big_images"
                  />
                </div>
                <p className="font__text__last">
                  Figure 12: Purification analysis of DME proteins with imidazole
                  elution gradient by 15% SDS-PAGE. E1 (20 mM imidazole), E2 (200
                  mM imidazole), E3 (400 mM imidazole), MW (molecular weight), TL
                  (total lysate). 4 µL of molecular weight and 15 µL of samples +
                  4 µL of loading buffer 3X + 1 µL of DTT were added to the other
                  wells. The arrow indicates the expected protein weight
                  range.With the aim of confirming the molecular weight of the
                  purified proteins, we performed SDS-PAGE gel electrophoresis.
                </p>
                <p className="paragraph__education">
                  For the DME1 protein, we observed that Eluate 2 matched the
                  expected molecular weight, while Eluate 1 and the total lysate
                  showed lower correspondence. This suggests that the purification
                  may not have been very efficient, or that there may have been an
                  issue with the SDS-PAGE gel electrophoresis. For DME2, we
                  observed that Eluates 1, 2, and 3 had molecular weights close to
                  the expected value, but not exact. Meanwhile, the total lysate
                  had a better match with the expected molecular weight of the
                  protein, indicating possible errors during protein purification.
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/results/fotos-dos-g-is-com-legenda-7.svg"
                    alt="Panflavi purification analysis with imidazole elution gradient"
                    className="big_images"
                  />
                </div>
                <p className="font__text__last">
                  Figure 13: Purification analysis of Panflavi protein with
                  imidazole elution gradient by 15% SDS-PAGE. E1 (20 mM
                  imidazole), E2 (200 mM imidazole), E3 (400 mM imidazole), MW
                  (molecular weight), TL (total lysate). 4 µL of molecular weight
                  and 15 µL of samples + 4 µL of loading buffer 3X + 1 µL of DTT
                  were added to the other wells. The arrow indicates the expected
                  protein weight range.
                </p>
                <p className="paragraph__education">
                  With the aim of confirming the molecular weight of the purified
                  proteins, we performed SDS-PAGE gel electrophoresis. For the
                  DME1 protein, we observed that Eluate 2 matched the expected
                  molecular weight, while Eluate 1 and the total lysate showed
                  lower correspondence. This suggests that the purification may
                  not have been very efficient, or that there may have been an
                  issue with the SDS-PAGE gel electrophoresis. For DME2, we
                  observed that Eluates 1, 2, and 3 had molecular weights close to
                  the expected value, but not exact. Meanwhile, the total lysate
                  had a better match with the expected molecular weight of the
                  protein, indicating possible errors during protein purification.
                </p>
              </Accordion>
            </div>
          </div>
          <div>
            <div id="Immunological_assays">
              <Accordion title="Immunological Assays" >
                <h1 className="spreading__container__text" id="ELISAs">
                  Enzyme-Linked Immunosorbent Assays (ELISAs)
                </h1>
                <p className="paragraph__education">
                  Finally, Enzyme-Linked Immunosorbent Assays (ELISAs) were
                  performed to evaluate the ability of the recombinant
                  multiepitope protein DME to recognized by human and murine
                  antibodies.
                </p>
                <p className="paragraph__education">
                  Our DME2 protein was able to recognize anti-dengue IgM and IgG
                  antibodies with a ROC value of 0.63 and 0.85, respectively. The
                  ROC value for IgM is low to have true positive values. This can
                  be due to a low sensitivity of the multiepitope protein or to
                  the anti IgM secondary antibodies we used in this experiment,
                  which can be partially degraded. We should repeat this
                  experiment with new anti-IgM antibodies to discover the
                  sensitivity of the protein. The ROC value for anti-dengue IgG
                  antibodies should also be higher. A ROC value of 0.9 or higher
                  would be great for our DiagSyn kit. This experiment should be
                  repeated with a higher number of serum samples and new secondary
                  antibodies.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/results/resultadodme-elisa.webp"
                  alt="DME2 multiepitope protein ELISA results"
                  className="big_images"
                />
                <p className="font__text__last">
                  Figure 14: Diagnosis of Dengue in human sera with DME2
                  multiepitope protein. Serum samples were diluted 1:50 and 50 μl
                  were tested against the DME2 multiepitope protein at a
                  concentration of 30 μg/mL. Positive or negative IgM serum
                  samples (Euroimmun test) were used. The binding of DME2 to IgM
                  (red) or IgG (blue) antibodies is shown. The ROC values were
                  calculated using GraphPad Prism. Control and -: Instead of serum
                  samples anti his-TAG antibody was added or not. Data are
                  presented as mean ± SD of a representative experiment with three
                  replicates.
                </p>
                <h1
                  className="spreading__container__text"
                  id="Antigenicity_Software"
                >
                  Antigenicity Software
                </h1>
                <p className="paragraph__education">
                  The software calculates the antigenicity of individual epitopes
                  and of mutilepitope proteins. It is based on the use of the
                  VaxiJen, GRAVY, and length data, for each epitope. First, the
                  individual epitope antigenicity weight was calculate. Then the
                  antigenicity weight of the multiepitope protein is the sum of
                  the weights of individual epitope in a multi was calculated.
                  This is all done to estimate the best epitopes and their
                  antigenicity levels, as well as the antigenicity of the
                  multi-epitope proteins created.
                </p>
                <p className="paragraph__education">
                  The results are obtained in CSV files, resulting in different
                  tables:
                  <ul>
                    <li>
                      General table showing the normalized values of VaxiJen,
                      Gravy, and the size of each epitope for each protein and
                      their calculated weights (W), as well as the W value for the
                      multi-epitope protein.
                    </li>
                    <li>
                      Tables ranking epitopes by protein groups, to determine
                      which of the possible epitopes would be the best. In our
                      case, we have epitope groups for the Dengue, Zika, and
                      Chikungunya proteins.
                    </li>
                    <li>
                      General ranking table of proteins, showing which would be
                      the most antigenic.
                    </li>
                  </ul>
                </p>
                <p className="paragraph__education">
                  The first table (FIG 15) provides the immunogenic Weight of
                  individual epitopes selected for each protein and the
                  immunogenic Weight for each protein, besides the normalizated
                  parameters values. We will further analyze the results of this
                  table later using the following tables.
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/results/fig-14-tabela-geral.webp"
                    alt="General results of the epitopes"
                    className="big_images"
                  />
                </div>
                <p className="font__text__last">
                  Figure 15: General results of the epitopes present in each
                  protein and their respective normalized values of their
                  parameters, and the total Weight (W) of each protein. DMEA4=DME1
                  and DMEB4=DME2.
                </p>
                <p className="paragraph__education">
                  Analyzing the epitope ranking tables by protein group (FIGs 16,
                  17 and 18) we concluded that the best (most antigenic) epitopes
                  were Ep 13 (W=3.6187) for Dengue, Ep4 (W=4.7443) for Zika and
                  Ep1(W=8) for Chikungunya.
                </p>
                <p className="paragraph__education">
                  In the following tables the epitopes were ranked by their
                  Weight_Wi:
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/results/fig-15-ranking-dme.webp"
                    alt="Ranking DME epitopes"
                    className="big_images"
                  />
                </div>
                <p className="font__text__last">
                  Figure 16: Ranking DME epitopes
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/results/fig-16-ranking-zme.webp"
                    alt="Ranking ZME epitopes"
                    className="big_images"
                  />
                </div>
                <p className="font__text__last">
                  Figure 17: Ranking ZME epitopes
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/results/fig-17-ranking-chikme.webp"
                    alt="Ranking ChikME epitopes"
                    className="big_images"
                  />
                </div>
                <p className="font__text__last">
                  Figure 18: Ranking ChikME epitopes
                </p>
                <p className="paragraph__education">
                  To know the sequence of these epitopes, simply look at which
                  ones had been named by these Epitope IDs. The following tables
                  (FIG 19) show the relationship between the amino acid sequence
                  of the epitopes and their respective Epitope ID for each group
                  of proteins.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/results/fig-18-tabela-epitopos.webp"
                  alt="Epitope sequences and IDs"
                  className="results__image"
                />
                <p className="font__text__last">
                  Figure 19:(A) DME epitopes, (B) ZME epitopes, (C) CHIKME
                  epitopes.
                </p>
                <p className="paragraph__education">
                  Finally, the immunogenic weight of the proteins were calculated
                  (FIG 20)
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/results/fig-19-ranking-prote-nas.webp"
                    alt="Protein weight and ranking"
                    className="big_images"
                  />
                </div>
                <p className="font__text__last">
                  Figure 20: Protein weight and ranking calculated by the
                  software.
                </p>
                <p className="paragraph__education">
                  We arrived at the conclusion that ChikME1 (W=3.5636) and DMEBR
                  (W= 2.6627 ) owned the highest antigenicity among Chikungunya
                  and Dengue protiens, respectively.
                </p>
                <h1
                  className="spreading__container__text"
                  id="Verification_of_the_Immunogenicity_Software"
                >
                  Verification of the Immunogenicity Software
                </h1>
                <p className="paragraph__education">
                  To verify that the software's results match reality, ELISA tests
                  are still required. After these tests, the software can be
                  adjusted if necessary or validated for future epitope
                  selections. However, we can analyze it with previous published
                  data. To test and validate the software, we compared 03
                  previously published Zika multiepitope proteins (Pereira et al.
                  "Design, development, and validation of multi-epitope proteins
                  for serological diagnosis of Zika virus infections and
                  discrimination from dengue virus seropositivity. 2024), as they
                  were tested with Zika infected sera.
                </p>
                <p className="paragraph__education">
                  We took advantage that they had calculated the ROC value of each
                  protein and used it instead of the dissociation constant
                  (antigen vs antibody). First, we calculated the immunogenicity
                  weight (W) of each epitope used in these three proteins ZIK1,
                  ZIK2, and ZIK3, and the immunogenicity weight (W) of the
                  proteins. Then we tested whether the Receiver Operating
                  Characteristic (ROC) could be treated as an exponential of W
                  (FIG. 22), doing an exponential regression.
                </p>
                <img
                  src="https://static.igem.wiki/teams/5813/results/fig-20-tabela-zik.webp"
                  alt="Tables for ZIK1, ZIK2, ZIK3, and ZME comparison"
                  className="results__image"
                />
                <p className="font__text__last">
                  Figure 21: (A) Table listing the epitopes used in the ZIK1,
                  ZIK2, ZIK3, and ZME proteins, with their respective VaxiJen,
                  Gravy, and size values. (B) Table of the epitopes used in each
                  protein. (C) Table with the W values calculated from the
                  software and ROC values obtained from proteins in the
                  literature.
                </p>
                <p className="paragraph__education">
                  Analyzing these values, we can see that the ascending order of
                  ROC and W values are the same, serving as a form of validation
                  for the software, since the higher the ROC, the greater the
                  protein's antigenicity. Our protein (ZME) has a higher W
                  (2.6417), thus expecting it to be more antigenic.
                </p>
                <p className="paragraph__education">
                  Using the results obtained for the proteins in the article, a
                  ROC fit was performed as an exponential function of W, following
                  the model below. Where the actual points refer to the W and ROC
                  pairs of each protein in the literature, as shown in Figure 21C.
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/results/eq.webp"
                    alt="Equation"
                    className="big_images_1"
                  />
                </div>
                <p className="paragraph__education">
                  The graph below was then obtained:
                </p>
                <div className="image__tag">
                  <img
                    src="https://static.igem.wiki/teams/5813/results/gr-fico.webp"
                    alt="Exponential ROC fit as a function of W"
                    className="big_images"
                  />
                </div>
                <p className="font__text__last">
                  Figure 22: Exponential ROC fit as a function of W, using 3 real
                  data points, knowing that the ROC limit is 1.
                </p>
                <p className="paragraph__education">
                  It is worth noting that the more experimental data points, the
                  more accurate the fit would be. With these curve we can expect
                  that our Zika multiepitope protein would have a ROC value of
                  0.9922 = 99.22%, a great value.
                </p>
              </Accordion>
            </div>
          </div>
        </article>
        <aside className="sidebar">
          <ul>
            <li>
              <a href="#Abstract" className="sumario">
                Abstract
              </a>
            </li>
            <li>
              <a href="#Modeling_of_Proteins" className="sumario">
                Modeling of Proteins
              </a>
            </li>
            <li>
              <a
                href="#Transformation_and_Expression_of_Multiepitope_Proteins"
                className="sumario"
              >
                Transformation and Expression of Multiepitope Proteins
              </a>
              <ul>
                <li>
                  <a
                    href="#Plasmid_Construction_and_transformation"
                    className="sumario_sub"
                  >
                    Plasmid Construction and transformation
                  </a>
                </li>
                <li>
                  <a
                    href="#Multiepitope_Protein_Expression"
                    className="sumario_sub"
                  >
                    Multiepitope Protein Expression
                  </a>
                </li>
              </ul>
            </li>
            <li>
              <a href="#Multiepitope_Protein_Purification" className="sumario">
                Multiepitope Protein Purification
              </a>
            </li>
            <li>
              <a href="#Immunological_assays" className="sumario">
                Immunological assays
              </a>
              <ul>
                <li>
                  <a href="#ELISAs" className="sumario_sub">
                    Enzyme-Linked Immunosorbent Assays (ELISAs)
                  </a>
                </li>
                <li>
                  <a href="#Antigenicity_Software" className="sumario_sub">
                    Antigenicity Software
                  </a>
                </li>
                <li>
                  <a
                    href="#Verification_of_the_Immunogenicity_Software"
                    className="sumario_sub"
                  >
                    Verification of the Immunogenicity Software
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </aside>
      </section>
      <div className="liners"></div>
    </>
  );
}
