export default function TarjetaServicio(props){
  return(
    <div className="col-md-4 mb-3">
      <article className="card h-100 p-3 shadow-sm tarjeta-servicio">
        <span className="fs-1 text-primary tarjeta-servicio_icono">{props.icono}</span>
        <h3 className="card-title">{props.titulo}</h3>
        <p className="card-text">{props.descripcion}</p>
      </article>
    </div>
  );
}