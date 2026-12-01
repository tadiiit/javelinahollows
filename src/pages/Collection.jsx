import { useParams } from "react-router-dom";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import ItemCard from "../components/common/ItemCard.jsx";
import SectionTitle from "../components/common/SectionTitle.jsx";
import { Loading,ErrorState,EmptyState } from "../components/common/States.jsx";
import { useStays,useServices,useAddons } from "../hooks/usePublicData.js";
import { asArray } from "../utils/data.js";
const config={stays:["A PLACE TO STAY","Find your desert hideaway","Explore the accommodation currently available at Javelina Hollows."],services:["THOUGHTFUL HOSPITALITY","Services to shape your stay","Discover the services currently offered by the property."],addons:["THE FINISHING TOUCH","Make it your own","Explore optional extras currently available for your stay."]};
export default function Collection({type}) {
 const query=type==="stays"?useStays():type==="services"?useServices():useAddons();
 const [eyebrow,title,description]=config[type];
 return <><Navbar/><main className="page-main"><div className="container"><SectionTitle eyebrow={eyebrow} title={title} description={description}/>{query.isLoading?<Loading/>:query.isError?<ErrorState error={query.error}/>:asArray(query.data).length?<div className="card-grid">{asArray(query.data).map((item,i)=><ItemCard key={item.id??i} item={item} type={type}/>)}</div>:<EmptyState title={`No ${type} listed`} text="There is nothing to display at the moment. Please contact Javelina Hollows for more information."/>}</div></main><Footer/></>;
}
