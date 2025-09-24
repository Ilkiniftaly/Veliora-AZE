// import { forwardRef, useEffect, useState } from "react";

// function MetalsLive() {
//   const [rates, setRates] = useState<any>(null);

//   useEffect(() => {
//     async function load() {
//       const res = await fetch("http://localhost:3000/api/metals"); // Next.js backend URL
//       const data = await res.json();
//       setRates(data.rates);
//     }
//     load();
//     const id = setInterval(load, 30000); // 30 saniyədə bir yenilə
//     return () => clearInterval(id);
//   }, []);

//   if (!rates) return <div>Yüklənir...</div>;

//   return (
//     <div>
//       <p>Qızıl: {rates.XAU.toFixed(2)} AZN</p>
//       <p>Gümüş: {rates.XAG.toFixed(2)} AZN</p>
//     </div>
//   );
// }

// export default MetalsLive;
