export default function DeclaracionCard({ d }) {
  const fecha = d.fecha?.toDate ? d.fecha.toDate().toLocaleString("es-DO") : "";

  return (
    <article className="card">
      <div className="card-top">
        <strong>Para: {d.destinatario}</strong>
        {!d.publica && <span className="badge">🔒 Privada</span>}
      </div>
      <p className="cuerpo">{d.cuerpo}</p>
      <small>
        {d.anonima ? "Anónimo" : `@${d.autorUsuario}`}
        {fecha && ` · ${fecha}`}
      </small>
    </article>
  );
}