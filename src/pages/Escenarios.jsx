import * as elementosUi from '../utils/elementosUi.jsx';

export default function Escenarios({ agenda }) {
    const escenarios = elementosUi.crearBloqueEscenarios(agenda)
    
    return (
    <section>

  <h1>Programación por escenarios</h1>

  <div className="rejilla-js">
        {escenarios}
  </div>

</section>
  );



}