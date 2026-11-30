import { Link } from "react-router-dom";
import { COURSES_DATA } from "../../data/coursesData";
import lt_logo from "../../assets/images/branding/LT_icon.png";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="brand-tier">
        <Link to="/" className="nav-logo">
          <span className="logo-icon"><img className="logo-img" src={lt_logo} alt="" /></span>
          <span className="brand-name">
            LearnTube
          </span>
        </Link>
        <p className="mission">Level-led and structured technology lessons without distractions.</p>
      </div>
      <nav className="footer-nav" aria-label="Footer">
        <div className="page-links">
          <p>Explore</p>
          <div>
            <Link to="/">Home</Link>
            <Link to="/catalog">Catalog</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>
        </div>
        <div className="topic-links">
          <p>Topics</p>
          <div>
            {
              COURSES_DATA?.map((topic) => (
                <Link key={topic.topicId} to={`/courses/${topic.topicId}`}>{topic.name}</Link>
              ))
            }
          </div>
        </div>
      </nav>
      <div className="copyright-box">
        <p>&copy; {new Date().getFullYear()} LearnTube.</p>
        <p>All rights reserved.</p>
      </div>
    </footer>
  );
}
