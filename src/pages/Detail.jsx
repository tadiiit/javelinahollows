import { Link,useParams } from "react-router-dom";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import { Loading,ErrorState,EmptyState } from "../components/common/States.jsx";
import { useStay,useService,useAddon } from "../hooks/usePublicData.js";
import { getName,getDescription,getImage,getPrice,getCapacity } from "../utils/data.js";
export default function Detail({type}) {
 const {id}=useParams();
 const query=type==="stays"?useStay(id):type==="services"?useService(id):useAddon(id);
 if(query.isLoading)return <><Navbar/><Loading/><Footer/></>;
 if(query.isError)return <><Navbar/><ErrorState error={query.error}/><Footer/></>;
 if(!query.data)return <><Navbar/><EmptyState title="This page is unavailable"/><Footer/></>;
 const item=query.data; const image=getImage(item);
 return <><Navbar/><main className="detail-page"><div className="container"><Link className="text-link" to={`/${type}`}>← Back to {type}</Link><div className="detail-grid"><div className="detail-image">{image?<img src={image} alt={getName(item)}/>:<div className="image-placeholder">Javelina Hollows</div>}</div><div className="detail-copy"><span className="eyebrow">JAVELINA HOLLOWS</span><h1>{getName(item)}</h1><p>{getDescription(item)||"Contact us for more information about this offering."}</p>{getCapacity(item)&&<p><strong>Guest capacity:</strong> {getCapacity(item)}</p>}{getPrice(item)!=null&&<p><strong>Price:</strong> {item.currency||"USD"} {getPrice(item)}</p>}<Link className="button button-dark" to={type==="stays"?`/booking?stay=${id}`:"/contact"}>{type==="stays"?"Check availability":"Enquire about this"}</Link></div></div></div></main><Footer/></>;
}
