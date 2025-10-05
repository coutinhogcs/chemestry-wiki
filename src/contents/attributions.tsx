import React from "react";
import WebViewComponent from "../components_screens/Webview";
const Attributions: React.FC = () => {
  return (
    <React.Fragment>
      <div className="attributions_container">
        <img src="https://static.igem.wiki/teams/5813/attributions/atributions-baner.webp" alt="attributions banner"  className="attributions_banner"/>
      </div>
      <WebViewComponent/>
    </React.Fragment>
  );
};

export default Attributions;
