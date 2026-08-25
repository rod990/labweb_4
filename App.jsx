import ListaServicios from './componentes/ListaServicios';
import PanelFavoritos from './componentes/PanelFavoritos'; 
function App(){
  return(
    <div className="container mt-5">
      <h1 className="text-center mb-5">Proyecto</h1>
      <section className="mb-5">
        <h2 className="mb-4">Servicios</h2>
        <ListaServicios />
      </section>
      <hr className="my-5" />
      <section>
        <h2 className="mb-4">Panel</h2>
        <PanelFavoritos 
          elementos={[
            {id:1,nombre:'Servicios'},
            {id:2,nombre:'Enlace de Contacto'},
            {id:3,nombre:'Diseño'}
          ]} 
        />
      </section>
    </div>
  );
}
export default App;