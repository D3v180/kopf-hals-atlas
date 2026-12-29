// Lokaler Speicher, der auch bei gesperrtem oder beschädigtem localStorage funktioniert.
export function oeffneSpeicher(ablage) {
  const puffer = new Map();
  const s = {
    dauerhaft: Boolean(ablage),
    hole(name, ersatz) {
      if (puffer.has(name)) return puffer.get(name);
      let wert = ersatz;
      try {
        const roh = ablage?.getItem('kh-atlas:' + name);
        if (roh != null) {
          const w = JSON.parse(roh);
          if (typeof w === typeof ersatz && Array.isArray(w) === Array.isArray(ersatz) && w !== null) wert = w;
        }
      } catch { /* beschädigter Eintrag: Ersatzwert verwenden */ }
      puffer.set(name, wert);
      return wert;
    },
    setze(name, wert) {
      puffer.set(name, wert);
      try { if (!ablage) throw new Error(); ablage.setItem('kh-atlas:' + name, JSON.stringify(wert)); } catch { s.dauerhaft = false; }
    },
  };
  return s;
}
let ablage;
try { ablage = globalThis.window?.localStorage; } catch { /* vom Browser gesperrt */ }
export const speicher = oeffneSpeicher(ablage);
