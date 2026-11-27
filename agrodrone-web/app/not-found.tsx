import Link from "next/link";
export default function NotFound() {
  return (
    <main id="contenido" className="section container prose">
      <p className="eyebrow">PÁGINA NO ENCONTRADA</p>
      <h1>Retomemos el rumbo.</h1>
      <p>
        Esta dirección no existe. Explora nuestras soluciones desde el inicio.
      </p>
      <Link href="/" className="button">
        Volver al inicio
      </Link>
    </main>
  );
}
