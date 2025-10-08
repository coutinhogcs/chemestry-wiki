import { Accordion } from "../components_screens/accordion";
export function Notebook() {
  return (
    <>
      <div className="notebook_banner">
        <img
          src="https://static.igem.wiki/teams/5813/notebook/notebook-banner.webp"
          alt="notebook banner"
          className="notebook_banner_image"
        />
      </div>
      <div className="image__tag">
        <Accordion title="Bioinformatics analysis of DME protein">
          <iframe
            src="https://static.igem.wiki/teams/5813/notebook/notebook-bioinformatica-dme-2025.pdf"
            width="100%"
            height="1000px"
            style={{ border: "none" }}
            title="Bioinformatics analysis of DME protein"
          ></iframe>
        </Accordion>
      </div>
      <div className="image__tag">
        <Accordion title="Bioinformatics analysis of ZME protein">
          <iframe
            src="https://static.igem.wiki/teams/5813/notebook/bioinformatics-zme.pdf"
            width="100%"
            height="1000px"
            style={{ border: "none" }}
            title="Bioinformatics analysis of ZME protein"
          ></iframe>
        </Accordion>
      </div>
      <div className="image__tag">
        <Accordion title="Western blot for recognition and analysis of proteins">
          <iframe
            src="https://static.igem.wiki/teams/5813/notebook/notebooks-wb.pdf"
            width="100%"
            height="1000px"
            style={{ border: "none" }}
            title="Western blot for recognition and analysis of proteins"
          ></iframe>
        </Accordion>
      </div>

      <div className="image__tag">
        <Accordion title="ELISA analysis of DME protein">
          <iframe
            src="https://static.igem.wiki/teams/5813/notebook/elisa-dme-notebook.pdf"
            width="100%"
            height="1000px"
            style={{ border: "none" }}
            title="ELISA analysis of DME protein"
          ></iframe>
        </Accordion>
      </div>
      <div className="liners"></div>
    </>
  );
}
