export function toCents(text) { 
    const clean = String(text).trim().replace(',', '.');
     if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null;
      return Math.round(Number(clean) * 100); 
    } 

export function formatRand(cents) {
     const sign = cents < 0 ? '-' : ''; 
     return `${sign}R${(Math.abs(cents) / 100).toFixed(2)}`; 
    }