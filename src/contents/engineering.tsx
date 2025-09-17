export function Engineering() {
  return (
    <>
      <div className="modeling__main__container">
        <header className="modeling__hearder">
          <img src="https://static.igem.wiki/teams/5813/modeling/modeling-banner.webp" alt="modeling banner" className="modeling__banner__hearder" />
        </header>
      </div>
      <section>
        <div className="image__tag">
          <h1 className="spreading__container__text">Overview</h1>
          <p className="subparagrath">To develop multiepitope protein models to detect  independently Dengue (DENV), Zika (ZIKV), and Chikungunya (CHIKV) viruses, we used different modeling softwares. First, epitopes of different lengths for each virus were selected  and tested in silico, for antigenicity and sequence identity with other arboviruses and SARS-CoV-2. Then, the most promising epitopes were selected and integrated using linkers, forming multiple models for each protein (each with epitopes sorted in different orders and with different types of linkers). The different multiepitope protein sequences  were then analyzed for physicochemical parameters, hydrophobicity and tertiary structure, which was validated by assesses using the Ramachandran plot. Finally, the models with the best predictions were selected. Durante o processo, houve detalhes que foram observados e aprimorados para o desenvolvimento de novos modelos de cada uma das proteínas multiepítopos, seguindo a estratégia da metodologia Design, Build, Test and Learn (DBTL) e, por isso, ao final, obtivemos, no total, dois modelos da proteína multiepítopo da dengue (DME), um modelo da proteína multiepítopo da zika (ZME) e três modelos da proteína multiepítopo da Chikungunya (ChikME).</p>
        </div>
      </section>

      <div className="liners"></div>
    </>
  );
}
