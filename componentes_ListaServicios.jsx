import TarjetaServicio from "./TarjetaServicio";
const servicios=[
  {id:1,icono:"💻",titulo:"Desarrollo Web",descripcion: "Creación de sitios dinámicos y responsivos." },
  {id:2,icono:"🖥️",titulo:"Arquitectura de software",descripcion:"Planificacion de softwarey mucho mas." },
  {id:3,icono:"📝",titulo:"Gestion de proyectos complejos",descripcion:"Planificacion de proyectos a largo plazo" },
  {id:4,icono:"📊",titulo:"Ccia. negligencia de datos", descripcion: "Procesamientos de datos, y el entendimientos de estas mismas" }
];

export default function ListaServicios(){

  if (servicios.length===0){
    return <p className="alert alert-warning">No hay servicios disponibles</p>;
  }
  return(
    <div className="row">
      {servicios.map(servicio => (
        <TarjetaServicio 
          key={servicio.id} 
          icono={servicio.icono}
          titulo={servicio.titulo}
          descripcion={servicio.descripcion}
        />
      ))}
    </div>
  );
}