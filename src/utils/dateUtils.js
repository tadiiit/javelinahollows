export const todayISO = () => new Date().toISOString().slice(0, 10);
export const isValidStayRange = (checkIn, checkOut) => Boolean(checkIn && checkOut && checkOut > checkIn);
export const nightsBetween = (a, b) => Math.max(0, Math.round((new Date(b) - new Date(a)) / 86400000));
