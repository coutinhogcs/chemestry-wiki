import Nav from "react-bootstrap/Nav";
import BootstrapNavbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";
import Pages from "../pages.ts";

export function Navbar() {
  const pages = Pages.map((item, pageIndex) => {
    if ("folder" in item && item.folder) {
      const folderItems = item.folder.map((subpage, subpageIndex) => {
        if (subpage.path) {
          return (
            <NavDropdown.Item
              key={`subpage-${pageIndex}-${subpageIndex}`}
              as={Link}
              to={subpage.path}
            >
              {subpage.name}
            </NavDropdown.Item>
          );
        }
      });
      return (
        <NavDropdown
          key={`page-${pageIndex}`}
          title={item.name}
          id={`page-${pageIndex}`}
        >
          {folderItems}
        </NavDropdown>
      );
    } else if ("path" in item && item.path) {
      return (
        <Nav.Link key={`page-${pageIndex}`} as={Link} to={item.path}>
          {item.name}
        </Nav.Link>
      );
    }
  });

  return (
   <BootstrapNavbar expand="lg" className="navbar">
  <div className="navbar-content">
    <a href="/rio-ufrj-brazil/">
      <img
        src="https://static.igem.wiki/teams/5813/home/logocompleta-1.svg"
        alt="Logo OSIRIS"
        className="logo"
      />
    </a>
    <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
  </div>

  <BootstrapNavbar.Collapse id="basic-navbar-nav" className="navbar-collapse-white">
    <Nav className="nav-white">{pages}</Nav>
  </BootstrapNavbar.Collapse>
</BootstrapNavbar>

  );
}
