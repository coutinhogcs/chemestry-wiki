
export function SixComponent() {
    return (
        <div >
            <div   className="moleculas">
                <img src="https://static.igem.wiki/teams/5813/home/molecula3.webp" alt="ChickME card" className="molecula3" />
                <img src="https://static.igem.wiki/teams/5813/home/molecula2.webp" alt="ZME card" className="molecula2" />
            </div>
            <div>
                <img src="https://static.igem.wiki/teams/5813/home/molecula1.webp" alt="DME card" className="molecula1" />
            </div>
            <div className="text__six__component">
                <h1 className="text__six">The tool we have created can be used by any iGEM team to build <b style={{ background: "var(--primary-color)", color: "var(--secondary-color)" }}> novel synthetic proteins</b> to be used for diagnostic tests.</h1>
            </div>
        </div>
    );
}