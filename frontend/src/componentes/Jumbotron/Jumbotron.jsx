import React from "react";
import styles from "./jumbotron.module.css";

export const Jumbotron = ({
    imagenFondo,
    titulo,
    subtitulo,
    referencia,
}) => {
    const esHome = referencia === "home";
    const clasesPorReferencia = {
        quien: "container d-flex flex-column align-items-end text-center",
        objetivos: "container d-flex flex-column align-items-start  text-center",
        links: "container d-flex flex-column align-items-start  text-center",
        contacto: "container d-flex flex-column align-items-end text-center"
    }
    const clasesContenedor = clasesPorReferencia[referencia] ?? "container";

    return (
        <div
            className={`${styles.jumbotron_edit_home}`}
            style={{
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                ...imagenFondo,
            }}
        >
            <div className={`${styles.jumbotron_content_edit}`}>
                {esHome ?
                    (<div
                        className={esHome ? "container d-flex flex-column align-items-center justify-content-center text-center" : ""}
                    >
                        <h1 className={`${styles.titulo_jumbo}`}>
                            {titulo}
                        </h1>
                    </div>)
                    :
                    (<div className={clasesContenedor}>
                        {subtitulo && (
                            <div className={styles.subtitulo_jumbo}>
                                <p>{subtitulo}</p>
                            </div>
                        )}
                    </div>
                    )

                }
            </div>
        </div>
    );
};