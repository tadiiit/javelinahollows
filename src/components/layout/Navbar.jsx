import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Leaf } from "lucide-react";
const links = [["Stays","/stays"],["Services","/services"],["Experiences","/experiences"],["Add-ons","/addons"],["Gallery","/gallery"],["About","/about"],["Contact","/contact"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="container nav-wrap">
      <Link to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark"><Leaf size={21}/></span><span>JAVELINA <small>HOLLOWS</small></span></Link>
      <nav className="desktop-nav">{links.map(([label,path]) => <NavLink key={path} to={path}>{label}</NavLink>)}</nav>
      <Link className="button button-dark nav-cta" to="/booking">Book Your Stay</Link>
      <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <nav className="mobile-nav">{links.map(([label,path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}<Link className="button button-dark" to="/booking" onClick={() => setOpen(false)}>Book Your Stay</Link></nav>}
  </header>;
}
