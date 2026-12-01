import { Routes,Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Collection from "./pages/Collection.jsx";
import Detail from "./pages/Detail.jsx";
import Booking from "./pages/Booking.jsx";
import Contact from "./pages/Contact.jsx";
import Editorial from "./pages/Editorial.jsx";
function Legal({type}){return <Editorial type={type==="privacy"?"about":"about"}/>;}
export default function App(){return <Routes>
 <Route path="/" element={<Home/>}/>
 <Route path="/stays" element={<Collection type="stays"/>}/><Route path="/stays/:id" element={<Detail type="stays"/>}/>
 <Route path="/services" element={<Collection type="services"/>}/><Route path="/services/:id" element={<Detail type="services"/>}/>
 <Route path="/addons" element={<Collection type="addons"/>}/><Route path="/addons/:id" element={<Detail type="addons"/>}/>
 <Route path="/experiences" element={<Editorial type="experiences"/>}/><Route path="/gallery" element={<Editorial type="gallery"/>}/><Route path="/about" element={<Editorial type="about"/>}/>
 <Route path="/contact" element={<Contact/>}/><Route path="/booking" element={<Booking/>}/>
 <Route path="/privacy" element={<Legal type="privacy"/>}/><Route path="/terms" element={<Legal type="terms"/>}/>
 <Route path="*" element={<main className="not-found"><h1>Page not found</h1><a href="/">Return home</a></main>}/>
 </Routes>}
