import { useEffect, useState } from "react";
import styles from "../Quien/quien.module.css";
import tragico from "../../assets/criticas_discos/1TragicoYfugaz.png";
import tiempos1 from "../../assets/criticas_discos/2tiemposdeimpacto.png";
import tiempos2 from "../../assets/criticas_discos/2tiemposdeimpacto2.png";
import melancolic1 from "../../assets/criticas_discos/3melancolic-ok.png";
import melancolic2 from "../../assets/criticas_discos/3melancolic2.png";
import trance1 from "../../assets/criticas_discos/3trance.png";
import lince1 from "../../assets/criticas_discos/4LInce.png";


export const Quien = () => {
    const [modalImagen, setModalImagen] = useState(null)

    const openModal = (src, alt) => {
        setModalImagen({ src, alt });
    };

    const closeModal = () => {
        setModalImagen(null)
    }

    /**
     * Para cerrar el modal pulsando Esc
     */
    useEffect(() => {
        const manejarEscape = (evento) => {
            if (evento.key === "Escape") {
                closeModal();
            }
        };

        if (modalImagen) {
            window.addEventListener("keydown", manejarEscape);
        }

        return () => {
            window.removeEventListener("keydown", manejarEscape);
        };
    }, [modalImagen]);


    return (
        <>
            <div className="container text-center">
                <h1 className="titulo">
                    BIOGRAFÍA Y CRÍTICAS
                </h1>
            </div>
            <main className={styles.contenido}>
                <div className="container p-3">

                    {/* Inicios */}
                    <section aria-labelledby="titulo-inicios" className="mb-5">
                        <h2 id="titulo-inicios">
                            Inicios en la música
                        </h2>
                        <p >
                            Ya desde pequeño Álex (29/04/92) mostraba sus inquietudes musicales.<br />
                            En 2008 y 2009, participa en el concurso infantil Veo Veo, donde queda segundo finalista en una de las ocasiones.
                            Vuelve a participar con 19 años en otro concurso de la televisión valenciana, así como en diferentes castings.
                        </p>
                    </section>


                    {/* Trágico y fugaz */}
                    <section aria-labelledby="titulo-tragico">
                        <h2 id="titulo-tragico">
                            2017 · Trágico y fugaz
                        </h2>

                        <p>
                            En 2017 da el gran salto musical, lanzando su primer álbum{" "}
                            <span className={styles.enlaceDestacado}>"Trágico y fugaz"</span>, con buen
                            recibimiento por parte de la crítica y público. Dentro de sus 10 temas
                            podemos encontrar canciones que hablan de la ansiedad y la crítica
                            social. Destacan algunos de sus sencillos como "Épico y mortal", "Como
                            dos cometas" o "El clímax final", esta última contando con la
                            colaboración de Gabri, vocalista del grupo Shinova.
                        </p>

                        <div className="d-flex align-items-center justify-content-center flex-wrap gap-3">
                            <button
                                type="button"
                                className={styles.botonImagen}
                                aria-label="Ampliar crítica de Los 40 Principales del álbum Trágico y fugaz"
                                onClick={() =>
                                    openModal(tragico, "Crítica de Los 40 Principales del álbum Trágico y fugaz")
                                }
                            >
                                <img src={tragico}
                                    className={styles.álbumImage}
                                    alt="Crítica de Los 40 Principales del álbum Trágico y fugaz"
                                >
                                </img>
                            </button>

                        </div>
                    </section>

                    {/* Tiempos de impacto */}
                    <section aria-labelledby="titulo-tiempos">
                        <h2 id="titulo-tiempos" >
                            2020 · Tiempos de impacto
                        </h2>

                        <p>
                            En 2020 lanza su nuevo disco,{" "}
                            <a href="https://www.siennaoficial.com/producto/disco-tiempos-de-impacto/?v=04c19fa1e772"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.enlaceDestacado}
                            >
                                "Tiempos de impacto"
                                <span className="visually-hidden">
                                    {" "}
                                    (se abre en una nueva pestaña para comprar el álbum Tiempos de impacto)
                                </span>
                            </a>
                            . Una continuación a sentimientos del anterior disco, mostrando sentimientos de resignación y enfado.
                            Destacan grandes temas como "El simulacro", "Una presa que atacar" o "La cabeza y el juicio."
                            La presentación se ve truncada por la pandemia, y Sienna empieza a girar cuando se van abriendo espacios cosechando, a pesar de las circunstancias, grandes éxitos.
                        </p>
                        <div className="d-flex align-items-center justify-content-center flex-wrap gap-3">
                            <button
                                type="button"
                                className={styles.botonImagen}
                                aria-label="Ampliar crítica de Cadena Ser del álbum Tiempos de Impacto"
                                onClick={() =>
                                    openModal(tiempos1, "Crítica de Cadena Ser del álbum Tiempos de Impacto")
                                }
                            >
                                <img src={tiempos1}
                                    className={styles.álbumImage}
                                    alt="Crítica de Cadena Ser del álbum Tiempos de Impacto"
                                >
                                </img>
                            </button>


                            <button
                                type="button"
                                className={styles.botonImagen}
                                aria-label="Ampliar crítica de Música Zero del álbum Tiempos de Impacto"
                                onClick={() =>
                                    openModal(tiempos2, "Crítica de Música Zero del álbum Tiempos de Impacto")
                                }
                            >
                                <img src={tiempos2}
                                    className={styles.álbumImage}
                                    alt="Crítica de Música Zero del álbum Tiempos de Impacto"
                                >
                                </img>
                            </button>
                        </div>
                    </section>

                    {/* Melancolic */}
                    <section aria-labelledby="titulo-Melancolic">
                        <h2 id="titulo-Melancolic" >
                            2021 · Melancolic
                        </h2>

                        <p>
                            En 2021 lanza {" "}
                            <a href="https://www.siennaoficial.com/producto/álbum-melancolic/?v=04c19fa1e772"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.enlaceDestacado}
                            >
                                Melancolic
                                <span className="visually-hidden">
                                    {" "}
                                    (se abre en una nueva pestaña para comprar el álbum Melancolic)
                                </span>
                            </a>
                            , un EP con 6 canciones donde se adentra en nuevos sonidos con los que recorre sentimientos "melancólicos",
                            con el trasfondo importante de la salud mental. Destaca "Se me para el tiempo", "Quiero que aparezcas aquí" o "Cómo has podido".
                        </p>

                        <div className="d-flex align-items-center justify-content-center flex-wrap gap-3">
                            <button
                                type="button"
                                className={styles.botonImagen}
                                aria-label="Ampliar crítica de Cadena Ser del álbum Melancolic"
                                onClick={() =>
                                    openModal(melancolic1, "Crítica de Cadena Ser del álbum Melancolic")
                                }
                            >
                                <img src={melancolic1}
                                    className={styles.álbumImage}
                                    alt="Crítica de Cadena Ser del álbum Melancolic"
                                >
                                </img>
                            </button>


                            <button
                                type="button"
                                className={styles.botonImagen}
                                aria-label="Ampliar crítica de CrazyMinds del álbum Melancolic"
                                onClick={() =>
                                    openModal(melancolic2, "Crítica de CrazyMinds del álbum Melancolic")
                                }
                            >
                                <img src={melancolic2}
                                    className={styles.álbumImage}
                                    alt="Crítica de CrazyMinds del álbum Melancolic"
                                >
                                </img>
                            </button>
                        </div>
                    </section>

                    {/* Trance */}
                    <section aria-labelledby="titulo-trance">
                        <h2 id="titulo-trance" >
                            2024 · Trance
                        </h2>

                        <p>
                            En 2024 nos sorprende con {" "}
                            <a href="https://www.siennaoficial.com/producto/vinilo-trance/?v=04c19fa1e772"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.enlaceDestacado}
                            >
                                Trance
                                <span className="visually-hidden">
                                    {" "}
                                    (se abre en una nueva pestaña para comprar el álbum Trance)
                                </span>
                            </a>
                            , un nuevo disco con 10 temas en los que nos habla de catarsis emocional y liberación. Recorre instintos primarios
                            dando importancia en sus sonidos a los synths. Destacan "Fuera(x3)", "Creí que era eterno" o "Como un animal."
                        </p>

                        <div className="d-flex align-items-center justify-content-center flex-wrap gap-3">
                            <button
                                type="button"
                                className={styles.botonImagen}
                                aria-label="Ampliar crítica de El Mundo de Tulsa del álbum Trance"
                                onClick={() =>
                                    openModal(trance1, "Crítica de El Mundo de Tulsa del álbum Trance")
                                }
                            >
                                <img src={trance1}
                                    className={styles.álbumImage}
                                    alt="Crítica de El Mundo de Tulsa del álbum Trance"
                                >
                                </img>
                            </button>
                        </div>
                    </section>

                    {/* Lince */}
                    <section aria-labelledby="titulo-lince" >
                        <h2 id="titulo-lince" >
                            2026 · Lince
                        </h2>

                        <p>
                            En 2026 presenta {" "}
                            <a href="https://universalmusiconline.es/products/sienna-lince-vinilo-color-blanco?pr_prod_strat=similar&pr_rec_id=405862e44&pr_rec_pid=10838707339603&pr_ref_pid=10838714253651&pr_seq=uniform"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.enlaceDestacado}
                            >
                                Lince
                                <span className="visually-hidden">
                                    {" "}
                                    (se abre en una nueva pestaña para comprar el álbum Lince)
                                </span>
                            </a>
                            , una nueva etapa discográfica de la mano de Universal Music
                            que amplía el universo sonoro del proyecto con un enfoque más maduro y
                            directo, consolidando su evolución tras Trance.
                        </p>

                        <div className="d-flex align-items-center justify-content-center flex-wrap gap-3">
                            <button
                                type="button"
                                className={styles.botonImagen}
                                aria-label="Ampliar crítica de 100 Pop Español del álbum Lince"
                                onClick={() =>
                                    openModal(lince1, "Crítica de 100 Pop Español del álbum Lince")
                                }
                            >
                                <img src={lince1}
                                    className={styles.álbumImage}
                                    alt="Crítica de 100 Pop Español del álbum Lince"
                                >
                                </img>
                            </button>
                        </div>
                    </section>


                    {/* Modal para ampliar críticas */}
                    {modalImagen && (
                        <div
                            className={styles.modal}
                            role="dialog"
                            aria-modal="true"
                            aria-label="Vista ampliada de la crítica"
                            onClick={closeModal}
                        >
                            <button
                                type="button"
                                className={styles.close}
                                aria-label="Cerrar imagen ampliada"
                                onClick={closeModal}
                            >
                                <span aria-hidden="true">&times;</span>
                            </button>

                            <img src={modalImagen.src}
                                className={styles.modalContent}
                                alt={modalImagen.alt || "Crítica ampliada"}
                                onClick={(e) => e.stopPropagation()}>
                            </img>
                        </div>
                    )}
                </div>
            </main >
        </>
    )
}