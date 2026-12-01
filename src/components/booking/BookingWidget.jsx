import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, Users, Search } from "lucide-react";
import { useStays } from "../../hooks/usePublicData.js";
import { asArray,getId,getName } from "../../utils/data.js";
import { todayISO } from "../../utils/dateUtils.js";
import { Loading } from "../common/States.jsx";
export default function BookingWidget() {
 const {data,isLoading}=useStays(); const stays=asArray(data);
 const [stay,setStay]=useState(""); const [inDate,setInDate]=useState(""); const [outDate,setOutDate]=useState(""); const [guests,setGuests]=useState(2);
 const navigate=useNavigate();
 const submit=(e)=>{e.preventDefault(); const q=new URLSearchParams({stay,checkIn:inDate,checkOut:outDate,guests:String(guests)}); navigate(`/booking?${q}`);};
 return <form className="booking-widget" onSubmit={submit}>
  <label><span>Check-in</span><CalendarDays size={17}/><input required type="date" min={todayISO()} value={inDate} onChange={e=>setInDate(e.target.value)}/></label>
  <label><span>Check-out</span><CalendarDays size={17}/><input required type="date" min={inDate || todayISO()} value={outDate} onChange={e=>setOutDate(e.target.value)}/></label>
  <label><span>Guests</span><Users size={17}/><select value={guests} onChange={e=>setGuests(Number(e.target.value))}>{[1,2,3,4,5,6,7,8,9,10].map(n=><option key={n} value={n}>{n} {n===1?"guest":"guests"}</option>)}</select></label>
  <label><span>Stay</span><select value={stay} onChange={e=>setStay(e.target.value)}><option value="">Choose a stay</option>{isLoading ? <option disabled>Loading stays…</option> : stays.map(s=><option key={getId(s)} value={getId(s)}>{getName(s)}</option>)}</select></label>
  <button className="button button-dark" type="submit"><Search size={17}/> Check availability</button>
 </form>;
}
