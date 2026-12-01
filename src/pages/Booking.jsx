import { useMemo,useState } from "react";
import { useLocation } from "react-router-dom";
import { useStays } from "../hooks/usePublicData.js";
import { staysApi } from "../api/stays.api.js";
import { submitEnquiry } from "../api/enquiries.api.js";
import { asArray,getId,getName } from "../utils/data.js";
import { isValidStayRange,todayISO,nightsBetween } from "../utils/dateUtils.js";
import { siteConfig } from "../config/siteConfig.js";
import Navbar from "../components/layout/Navbar.jsx"; import Footer from "../components/layout/Footer.jsx";
import { Loading,ErrorState } from "../components/common/States.jsx";

export default function Booking() {
 const params=new URLSearchParams(useLocation().search);
 const {data,isLoading,isError,error}=useStays();
 const stays=asArray(data);
 const [stay,setStay]=useState(params.get("stay")||"");
 const [checkIn,setCheckIn]=useState(params.get("checkIn")||"");
 const [checkOut,setCheckOut]=useState(params.get("checkOut")||"");
 const [guests,setGuests]=useState(Number(params.get("guests")||2));
 const [quote,setQuote]=useState(null); const [busy,setBusy]=useState(false); const [message,setMessage]=useState(""); const [problem,setProblem]=useState("");
 const [customer,setCustomer]=useState({firstName:"",lastName:"",email:"",phone:"",specialRequests:""});
 const selected=stays.find(s=>String(getId(s))===String(stay));
 const valid=isValidStayRange(checkIn,checkOut)&&checkIn>=todayISO()&&guests>0&&!!stay;
 const nights=useMemo(()=>nightsBetween(checkIn,checkOut),[checkIn,checkOut]);
 async function getQuote(){
  setProblem("");setMessage("");setQuote(null);
  if(!valid){setProblem("Choose a stay, valid dates and guest count first.");return;}
  setBusy(true);
  try { const result=await staysApi.quote(stay,{checkIn,checkOut,guests}); setQuote(result); }
  catch(e){setProblem(`We could not retrieve an authoritative quote: ${e.message}`);}
  finally{setBusy(false);}
 }
 async function sendRequest(e){
  e.preventDefault();setProblem("");setMessage("");
  if(!quote){setProblem("Please request a quote before submitting.");return;}
  setBusy(true);
  try {
   // This must be mapped to the actual EnquiryRequest DTO before production.
   const payload={firstName:customer.firstName,lastName:customer.lastName,email:customer.email,phone:customer.phone,message:customer.specialRequests,subject:"Stay booking request",stayId:stay,checkIn,checkOut,guests};
   await submitEnquiry(payload);
   setMessage("Your request has been submitted to the property. It is awaiting confirmation; this is not a confirmed reservation.");
  } catch(e){setProblem(`Your request could not be submitted: ${e.message}`);}
  finally{setBusy(false);}
 }
 return <><Navbar/><main className="page-main"><div className="container booking-page"><div className="booking-heading"><span className="eyebrow">PLAN YOUR VISIT</span><h1>Let's find your <em>desert escape.</em></h1><p>Choose your stay and dates. Availability and pricing are verified by the property system.</p></div>
 {isLoading?<Loading/>:isError?<ErrorState error={error}/>:<div className="booking-layout"><section className="booking-panel"><h2>Your stay</h2><label>Accommodation<select required value={stay} onChange={e=>{setStay(e.target.value);setQuote(null);}}><option value="">Choose a stay</option>{stays.map(s=><option key={getId(s)} value={getId(s)}>{getName(s)}</option>)}</select></label><div className="form-two"><label>Check-in<input type="date" min={todayISO()} value={checkIn} onChange={e=>{setCheckIn(e.target.value);setQuote(null);}}/></label><label>Check-out<input type="date" min={checkIn||todayISO()} value={checkOut} onChange={e=>{setCheckOut(e.target.value);setQuote(null);}}/></label></div><label>Guests<select value={guests} onChange={e=>{setGuests(Number(e.target.value));setQuote(null);}}>{Array.from({length:10},(_,i)=>i+1).map(n=><option key={n} value={n}>{n} {n===1?"guest":"guests"}</option>)}</select></label><button className="button button-dark full" disabled={busy||!valid} onClick={getQuote}>{busy?"Checking…":"Check availability & get quote"}</button><p className="form-note">Date selection is preliminary. The backend's availability and quote response are authoritative.</p>
 {quote&&<div className="quote-box"><h3>Quote received</h3><pre>{JSON.stringify(quote,null,2)}</pre><p className="form-note">Displayed response is from the booking backend. Confirm its DTO and present the final price fields in a customer-friendly format after integration review.</p></div>}
 </section><section className="booking-panel"><h2>Your details</h2><form onSubmit={sendRequest}><div className="form-two"><label>First name<input required value={customer.firstName} onChange={e=>setCustomer({...customer,firstName:e.target.value})}/></label><label>Last name<input required value={customer.lastName} onChange={e=>setCustomer({...customer,lastName:e.target.value})}/></label></div><label>Email<input required type="email" value={customer.email} onChange={e=>setCustomer({...customer,email:e.target.value})}/></label><label>Phone<input required type="tel" value={customer.phone} onChange={e=>setCustomer({...customer,phone:e.target.value})}/></label><label>Special requests<textarea rows="4" value={customer.specialRequests} onChange={e=>setCustomer({...customer,specialRequests:e.target.value})}/></label><button className="button button-dark full" disabled={busy||!quote}>{busy?"Submitting…":"Submit booking request"}</button><p className="form-note">Submitting sends a request for review, not an instant confirmed booking.</p></form></section></div>}
 {problem&&<p className="notice notice-error">{problem}</p>}{message&&<p className="notice notice-success">{message}</p>}
 </div></main><Footer/></>;
}
