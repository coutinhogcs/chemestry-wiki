
export function Parts() {


  return (
    <>
    <div className="container__parts">
       <section className="header__container__banner__parts">
       <img src="https://static.igem.wiki/teams/5813/wetlab/parts/banner-parts.webp" alt="banner parts" className="banner__image__parts"/>
       <img src="https://static.igem.wiki/teams/5813/wetlab/parts/parts-description.webp" alt="description parts" className="description__image__parts"/>
     </section>
     <section className="body__container__parts">
      <h1 className="spreading__container__text">
        Existing parts
      </h1>
      <img src="https://static.igem.wiki/teams/5813/wetlab/parts/blocoa-parts.webp" alt="bloco A" className="bloco__image__parts"/>
      <h1 className="spreading__container__text">New parts</h1>
      <img src="https://static.igem.wiki/teams/5813/wetlab/parts/blocob-parts.webp" alt="bloco B" className="bloco__image__parts__b"/>
     </section>
     <div className="liners"></div>
    </div>
    </>
  );
}
