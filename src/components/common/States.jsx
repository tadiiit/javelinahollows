export function Loading({label="Loading..."}) { return <div className="state"><span className="spinner"/><p>{label}</p></div>; }
export function ErrorState({error}) { return <div className="state state-error"><h3>We couldn't load this right now</h3><p>{error?.message || "Please try again in a little while."}</p></div>; }
export function EmptyState({title="Nothing to show yet", text="Please check back soon."}) { return <div className="state"><h3>{title}</h3><p>{text}</p></div>; }
