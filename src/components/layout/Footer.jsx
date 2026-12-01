import { Link } from "react-router-dom";
import { siteConfig } from "../../config/siteConfig.js";
export default function Footer() {
 return <footer className="footer"><div className="container footer-grid">
  <div><Link to="/" className="brand brand-light">JAVELINA <small>HOLLOWS</small></Link><p className="footer-copy">A quieter way to experience the desert. Discover your stay and make space for a slower pace.</p></div>
  <div><h4>Explore</h4><Link to="/stays">Stays</Link><Link to="/services">Services</Link><Link to="/experiences">Experiences</Link><Link to="/gallery">Gallery</Link></div>
  <div><h4>Information</h4><Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div>
  <div><h4>Get in touch</h4><a href={siteConfig.emailHref}>{siteConfig.email}</a><a href={siteConfig.phoneHref}>{siteConfig.phone}</a></div>
 </div><div className="container footer-bottom">© {new Date().getFullYear()} Javelina Hollows. All rights reserved.</div></footer>;
}
