import {Link} from "react-router-dom"
export default function Footer() {
  return (
    <footer className="footer">
      <Link to="/" className="nav-logo">
        <span className="logo-icon"><img className="logo-img" src="/src/assets/images/branding/LT_icon.png" alt="LearnTube logo" /></span>
        <span className="brand-name">
          LearnTube
        </span>
      </Link>
      <p className="mission">Level-led and structured technology lessons without distractions.</p>
      <div className="copy-box">
        <p>&copy; {new Date().getFullYear()} LearnTube.</p>
        <p>All rights reserved.</p>
      </div>
    </footer>
  );
}
