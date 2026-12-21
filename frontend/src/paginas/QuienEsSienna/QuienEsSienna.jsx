import React from "react";
import { Quien } from "../../componentes/Quien/Quien";
import { Jumbotron } from "../../componentes/Jumbotron/Jumbotron";
import { TimelineComponent } from "../../componentes/Timeline/Timeline";
import styles from "../QuienEsSienna/quienessienna.module.css"
import img from "../../assets/imagenes_jumbotron/jumbo_lince1.jpeg";

export const QuienEsSienna = () => {
  return (
    <div className="bg-color mb-3">
      <div>
        <Jumbotron
          imagenFondo={{
            backgroundImage: `url(${img})`,
            backgroundPosition: "center 68%",
          }}
          subtitulo="...ya no puedo hacer como si no existieras"
          referencia={"quien"}
        />
      </div>
      {/* Sección biografía */}
      <div>
        <Quien />
      </div>

      {/* Sección timeline */}
      <section aria-labelledby="Timeline-discografía-Sienna" >
        <div className="container text-center">
          <h2 className="titulo" id="Timeline-discografía-Sienna">
            UNA CARRERA IMPARABLE
          </h2>
        </div>
        <TimelineComponent />
      </section>
    </div>
  );
}