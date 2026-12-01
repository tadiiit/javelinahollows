import { Link } from "react-router-dom";
import { ArrowRight, Compass, Heart, Sun, Mail, Phone } from "lucide-react";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import BookingWidget from "../components/booking/BookingWidget.jsx";
import SectionTitle from "../components/common/SectionTitle.jsx";
import ItemCard from "../components/common/ItemCard.jsx";
import { Loading,ErrorState,EmptyState } from "../components/common/States.jsx";
import { useStays,useServices,useAddons } from "../hooks/usePublicData.js";
import { asArray } from "../utils/data.js";
import { siteConfig } from "../config/siteConfig.js";

const hero="https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=2200&q=85";
export default function Home() {
 const stays=useStays(), services=useServices(), addons=useAddons();
 return <><Navbar/><main>
  <section className="hero" style={{backgroundImage:`linear-gradient(90deg,rgba(20,34,27,.68),rgba(20,34,27,.12)),url(${hero})`}}>
   <div className="container hero-content"><span className="eyebrow eyebrow-light">A DESERT PLACE TO EXHALE</span><h1>Find Your Quiet<br/>in the Heart of<br/><em>the Desert.</em></h1><p>Discover a peaceful desert escape, thoughtfully designed stays, memorable experiences, and the freedom to explore at your own pace.</p><div className="hero-actions"><Link className="button button-sand" to="/stays">Explore our stays <ArrowRight size={17}/></Link><Link className="button button-outline" to="/experiences">Discover experiences</Link></div></div>
   <div className="container hero-booking"><BookingWidget/></div>
  </section>
  <section className="section intro-section"><div className="container intro-grid"><div className="intro-photo"><img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=85" alt="Desert landscape at golden hour" loading="lazy"/></div><div className="intro-copy"><span className="eyebrow">WELCOME TO JAVELINA HOLLOWS</span><h2>Room to breathe.<br/><em>Space to reconnect.</em></h2><p>Step away from the rush and make room for the moments that matter. Javelina Hollows invites you to discover a slower rhythm and a thoughtful desert stay.</p><Link className="text-link" to="/about">Get to know us <ArrowRight size={16}/></Link></div></div></section>
  <section className="section section-beige"><div className="container"><SectionTitle eyebrow="STAY A WHILE" title="Find a place that feels like yours" description="Explore the accommodation options currently offered by Javelina Hollows."/><DataSection query={stays} type="stays" empty="No stays are currently listed."/><div className="center mt-36"><Link className="button button-dark" to="/stays">View all stays</Link></div></div></section>
  <section className="section"><div className="container"><SectionTitle eyebrow="THOUGHTFUL EXTRAS" title="Make your time your own" description="Browse services and optional extras configured by the property."/><DataSection query={services} type="services" empty="No services are currently listed."/></div></section>
  <section className="experience-band"><div className="container experience-content"><span className="eyebrow eyebrow-light">THE DESERT, AT YOUR PACE</span><h2>Take the long way<br/><em>back to yourself.</em></h2><p>Let the landscape set the pace. Find your own way to unwind, explore, and enjoy the quiet.</p><Link className="button button-sand" to="/experiences">Explore experiences <ArrowRight size={17}/></Link></div></section>
  <section className="section"><div className="container"><SectionTitle eyebrow="THE LITTLE DETAILS" title="Add a little something special" description="Discover available add-ons to personalize your stay."/><DataSection query={addons} type="addons" empty="No add-ons are currently available."/></div></section>
  <section className="section section-beige"><div className="container why-grid"><div><span className="eyebrow">A DIFFERENT KIND OF GETAWAY</span><h2>Less rush.<br/><em>More wonder.</em></h2><p className="body-large">A stay should leave you feeling restored. Start with the space, then make the experience your own.</p></div><div className="values-grid"><Value icon={<Sun/>} title="A slower rhythm" text="Make space for unhurried moments."/><Value icon={<Compass/>} title="Room to explore" text="Find your own pace and path."/><Value icon={<Heart/>} title="A thoughtful stay" text="Plan the details that matter to you."/></div></div></section>
  <section className="contact-strip"><div className="container contact-strip-inner"><div><span className="eyebrow eyebrow-light">READY WHEN YOU ARE</span><h2>Your desert escape <em>awaits.</em></h2></div><div className="contact-actions"><Link className="button button-sand" to="/booking">Check availability</Link><a href={siteConfig.emailHref}><Mail size={17}/> Email us</a><a href={siteConfig.phoneHref}><Phone size={17}/> Call us</a></div></div></section>
 </main><Footer/></>;
}
function DataSection({query,type,empty}) {
 if(query.isLoading) return <Loading label="Loading from the property system…"/>;
 if(query.isError) return <ErrorState error={query.error}/>;
 const items=asArray(query.data).slice(0,3);
 if(!items.length) return <EmptyState title={empty} text="Please check back soon or contact the property for details."/>;
 return <div className="card-grid">{items.map((item,i)=><ItemCard key={item.id ?? i} item={item} type={type}/>)}</div>;
}
function Value({icon,title,text}) {return <div className="value-item"><span>{icon}</span><div><h3>{title}</h3><p>{text}</p></div></div>}
