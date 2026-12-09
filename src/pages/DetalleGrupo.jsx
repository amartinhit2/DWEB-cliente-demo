import * as elementosUi from '../utils/elementosUi.jsx';

 

export default function DetalleGrupo({ grupo,actuaciones }) {

  if (grupo === null) {

    return (

      <section>

        <h1>Grupo no encontrado</h1>

        <a className="enlace-festival" href="/cartel">Volver al cartel</a>

      </section>

    );

  }

 

  const filas = elementosUi.crearFilasIntegrantes(grupo.integrantes);

  return (
    

    <section>

      <h1>{grupo.nombre}</h1>

      <div className="tarjeta-js ficha-grupo">

        <img className="imagen-grupo"

          src={'data:image/jpeg;base64,' + grupo.imagenBase64}

          alt={'Imagen de ' + grupo.nombre} />

        <p className="introduccion">{grupo.descripcion}</p>

        <h2>Integrantes</h2>

        <ul>{filas}</ul>

      </div>

      <section class="tarjeta-js">
        <h2>Actuaciones del grupo</h2>
        <ul class="lista-festival">
          <li class="fila-agenda">
            <p>{actuaciones}</p>
          </li>
        </ul>
      </section>

      <a className="enlace-festival" href="/cartel">Volver al cartel</a>
    </section>
    

  );

}