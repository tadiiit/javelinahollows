import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { getId,getName,getDescription,getImage,getPrice,getCapacity } from "../../utils/data.js";
export default function ItemCard({item,type="stays"}) {
 const id=getId(item); const path=`/${type}/${id}`;
 const image=getImage(item);
 return <article className="item-card">
  <Link to={path} className="item-image">{image ? <img src={image} alt={getName(item)} loading="lazy"/> : <div className="image-placeholder">Javelina Hollows</div>}<span className="image-arrow"><ArrowUpRight/></span></Link>
  <div className="item-info"><div><h3>{getName(item)}</h3><p>{getDescription(item)}</p></div>
  <div className="item-meta">{getCapacity(item) && <span>Up to {getCapacity(item)} guests</span>}{getPrice(item) != null && <span>{item.currency || "USD"} {getPrice(item)}</span>}</div>
  <Link className="text-link" to={path}>Explore details <ArrowUpRight size={16}/></Link></div>
 </article>;
}
