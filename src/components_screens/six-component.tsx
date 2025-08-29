
export function SixComponent() {
    return (
        <div >
            <div   className="moleculas">
                <img src="src/public/images/molecula3.png" alt="ChickME card" className="molecula3" />
                <img src="src/public/images/molecula2.png" alt="ZME card" className="molecula2" />
            </div>
            <div>
                <img src="src/public/images/molecula1.png" alt="DME card" className="molecula1" />
            </div>
            <div className="text__six__component">
                <h1 className="text__six">The tool we have created can be used by any iGEM team to build <b style={{ background: "var(--primary-color)", color: "var(--secondary-color)" }}> novel synthetic proteins</b> to be used for diagnostic tests.</h1>
            </div>
        </div>
    );
}