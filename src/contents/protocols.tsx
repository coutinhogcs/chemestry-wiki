import { Accordion } from "../components_screens/accordion";

export function Protocols() {
    return (
        <>
            <div className="protocols_banner_container">
                <img src="https://static.igem.wiki/teams/5813/protocols/protocols-banner.webp" alt="protocols banner" className="protocols_banner" />
            </div>

            <div className="image__tag">
                <Accordion title="Bacterial transformation">
                    <iframe
                        src="https://static.igem.wiki/teams/5813/protocols/bacterial-transformation-protocol.pdf"
                        width="100%"
                        height="1000px"
                        style={{ border: "none" }}
                        title="Protocolo Bacteriano"
                    ></iframe>
                </Accordion>
            </div>

            <div className="image__tag">
                <Accordion title="Transformation by heat-shock and Protein Expression">
                    <iframe
                        src="https://static.igem.wiki/teams/5813/protocols/escherichia-coli-transformation-heat-shock-and-protein-expression-protocol.pdf"
                        width="100%"
                        height="1000px"
                        style={{ border: "none" }}
                        title="Protocolo Bacteriano"
                    ></iframe>
                </Accordion>
            </div>
             <div className="image__tag">
                <Accordion title="Molecular Dynamics Simulation">
                    <iframe
                        src="https://static.igem.wiki/teams/5813/protocols/molecular-dynamics-simulation.pdf"
                        width="100%"
                        height="1000px"
                        style={{ border: "none" }}
                        title="Protocolo Bacteriano"
                    ></iframe>
                </Accordion>
            </div>
            <div className="image__tag">
                <Accordion title="Selection of DME Epitopes">
                    <iframe
                        src="https://static.igem.wiki/teams/5813/protocols/selection-of-dme-epitopes.pdf"
                        width="100%"
                        height="1000px"
                        style={{ border: "none" }}
                        title="Protocolo Bacteriano"
                    ></iframe>
                </Accordion>
            </div>
            <div className="image__tag">
                <Accordion title="Protein electrophoresis (SDS-PAGE) and Western blotting">
                    <iframe
                        src="https://static.igem.wiki/teams/5813/protocols/protein-electrophoresis-wb.pdf"
                        width="100%"
                        height="1000px"
                        style={{ border: "none" }}
                        title="Protocolo Bacteriano"
                    ></iframe>
                </Accordion>
            </div>
           
        </>
    )
}