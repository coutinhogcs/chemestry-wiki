import GeneticPartsTable from "../components_screens/Table";

export function Parts() {
  return (
    <>
    <div className="container__parts">
       <section className="header__container__banner__parts">
       <img src="https://static.igem.wiki/teams/5813/wetlab/parts/banner-parts.webp" alt="banner parts" className="banner__image__parts"/>
       <img src="https://static.igem.wiki/teams/5813/wetlab/parts/parts-description-modificado.webp" alt="description parts" className="description__image__parts"/>
     </section>
     <section className="body__container__parts">
      <div className="first__table"></div>
      <h1 className="spreading__container__text">
        Existing parts
      </h1>
      <GeneticPartsTable />
     </section>
     <div className="liners"></div>
    </div>
    </>
  );
}
