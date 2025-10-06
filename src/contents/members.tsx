export function Members() {
  return (
    <>
      <div className="members__page">
        <header className="members__banner">
          <img
            src="https://static.igem.wiki/teams/5813/team/team-members.webp"
            alt="team banner"
            className="teams__banner__image"
          />
        </header>

        <section className="members__section">
          <img
            src="https://static.igem.wiki/teams/5813/team/our-team.webp"
            alt="our team description"
            className="teams__description__image"
          />
          <img
            src="https://static.igem.wiki/teams/5813/team/group-image.webp"
            alt="group image"
            className="teams__group__image"
          />
        </section>

        <article className="members__container">
          <div className="members__images__left">
            <img
              src="https://static.igem.wiki/teams/5813/team/member-ana-goulart.webp"
              alt="member ana goulart"
            />
            <img
              src="https://static.igem.wiki/teams/5813/team/member-ananda.webp"
              alt="member ananda"
            />
            <img
              src="https://static.igem.wiki/teams/5813/team/member-clarissa-rodrigues.webp"
              alt="member clarissa rodrigues"
            />
            <img
              src="https://static.igem.wiki/teams/5813/team/ana-souza-corrigido.svg"
              alt="member ana souza"
            />
            <img
              src="https://static.igem.wiki/teams/5813/team/member-ellen.webp"
              alt="member ellen"
            />
          </div>
          <div className="members__images__right">
            <img
              src="https://static.igem.wiki/teams/5813/team/member-clarissa-chacon.webp"
              alt="member clarissa chacon"
            />
            <img
              src="https://static.igem.wiki/teams/5813/team/member-anavitoria.webp"
              alt="member ana victoria"
            />
            <img
              src="https://static.igem.wiki/teams/5813/team/member-marcele.webp"
              alt="member marcele"
            />
            <img
              src="https://static.igem.wiki/teams/5813/team/lucas.webp"
              alt="member lucas"
            />
            <img
              src="https://static.igem.wiki/teams/5813/team/member-gabriel.webp"
              alt="member gabriel"
            />
          </div>
        </article>
        <section className="adv__section">
          <img
            src="https://static.igem.wiki/teams/5813/team/project-description-20251006-120035-0000.svg"
            alt="adv image"
            className="adv__image"
          />
          <img
            src="https://static.igem.wiki/teams/5813/team/pls.webp"
            alt="pls image"
            className="pls__image"
          />
        </section>
        <div className="liners"></div>
      </div>
    </>
  );
}
