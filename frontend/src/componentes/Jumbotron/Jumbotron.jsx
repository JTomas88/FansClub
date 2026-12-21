import React from "react";
import styles from "./jumbotron.module.css";

export const Jumbotron = ({
    imagenFondo,
    titulo = "-- SIENNA --",
    subtitulo,
    referencia,
}) => {
    const esHome = referencia === "home";
    const varianteClass = esHome
        ? styles.jumbotron_edit_home
        : styles.jumbotron_edit_default;

    return (
        <div
            aria-hidden="true"
            className={`${styles.jumbotron_base} ${varianteClass || ""}`}
            style={{
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                ...imagenFondo,
            }}
        >
            <div className={`jumbotron-content ${styles.jumbotron_content_edit}`}>
                <div
                    className={`container d-flex flex-column ${esHome
                        ? "align-items-center justify-content-center text-center"
                        : "align-items-start justify-content-end"
                        }`}
                >
                    <p
                        className={`display-1 fw-bold ${styles.titulo_jumbo} ${esHome ? styles.titulo_home_centrado : ""
                            }`}
                    >
                        {titulo}
                    </p>

                    {!esHome && subtitulo && (
                        <p className={`lead ${styles.subtitulo_jumbo}`}>
                            {subtitulo}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};