"use client";
import { useEffect, useState } from "react";
import products from "@/data/enterprise-products.json";
import { CatalogProductCard } from "@/components/catalog-product";
import { MavicFamily } from "@/components/mavic-family";

const aliases: Record<string, string> = { "matrice-4": "matrice-4e", "dji-mavic-3t": "mavic-3" };
const ids = new Set(["mavic-3", ...products.map(p => p.id)]);
export function EnterpriseCatalog() {
  const [selected, setSelected] = useState("matrice-4e");
  useEffect(() => {
    function syncHash() {
      const hash = window.location.hash.slice(1);
      const id = aliases[hash] || hash;
      if (ids.has(id)) setSelected(id);
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);
  function select(id: string) {
    setSelected(id);
    window.history.replaceState(null, "", "#" + id);
  }
  return <section id="equipos-enterprise" aria-label="Catálogo DJI Enterprise">
    <div className="container enterprise-picker">
      <label htmlFor="enterprise-product">Selecciona un equipo DJI Enterprise</label>
      <div className="enterprise-select-wrap"><select id="enterprise-product" value={selected} onChange={e => select(e.target.value)} aria-controls="enterprise-selected-product">
        <optgroup label="Drones compactos y captura especializada">
          <option value="matrice-4e">DJI Matrice 4E</option><option value="matrice-4t">DJI Matrice 4T</option><option value="mavic-3">DJI Mavic 3T</option><option value="mavic-3-multiespectral">DJI Mavic 3 Multiespectral</option><option value="matrice-5t">DJI Matrice 5T · disponibilidad por confirmar</option>
        </optgroup>
        <optgroup label="Operación remota y paquetes">
          {products.filter(p => ["matrice-4d-plus", "matrice-4td-plus", "matrice-4td-plus-rc", "matrice-5td", "matrice-5td-plus-rc", "dock-3"].includes(p.id)).map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
        </optgroup>
        <optgroup label="Plataforma industrial y sensores"><option value="matrice-400">DJI Matrice 400</option><option value="zenmuse-l3">DJI Zenmuse L3</option></optgroup>
      </select><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></div>
      <p>Consulta sus funciones, especificaciones y ficha técnica Agrodrone.</p>
    </div>
    <div id="enterprise-selected-product" aria-live="polite" aria-atomic="false">
      {selected === "mavic-3" ? <MavicFamily /> : <div className="container"><CatalogProductCard key={selected} product={products.find(p => p.id === selected)!} /></div>}
    </div>
  </section>;
}
