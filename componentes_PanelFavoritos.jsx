import{useState,useEffect} from "react";
const CLAVE_STORAGE="proy_fav";
export default function PanelFavoritos({elementos=[]}){
  const[favoritos,setFavoritos]=useState(()=>{
    const guardados=localStorage.getItem(CLAVE_STORAGE);
    return guardados?JSON.parse(guardados):[];
  });
  useEffect(()=>{
    localStorage.setItem(CLAVE_STORAGE,JSON.stringify(favoritos));
  },[favoritos]);
  function alternarFavorito(id){
    setFavoritos(prev=>
      prev.includes(id)?prev.filter(favId=>favId!==id):[...prev,id]
    );
  }
  return(
    <section className="panel-favoritos mt-4 p-3 border rounded">
      <p className="fw-bold">Favoritos seleccionados:{favoritos.length}</p>
      <ul className="list-group">
        {elementos.map(el=>(
          <li key={el.id}className={`list-group-item d-flex justify-content-between align-items-center${favoritos.includes(el.id)?'list-group-item-success favorito--activo':''}`}>
            {el.nombre}
            <button className="btn btn-sm btn-outline-primary"onClick={()=>alternarFavorito(el.id)}>
              {favoritos.includes(el.id) ? 'Quitar':'Agregar'}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}