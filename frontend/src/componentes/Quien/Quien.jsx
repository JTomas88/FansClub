import { useEffect, useState } from "react";
import styles from "../Quien/quien.module.css";
import tragico from "../../assets/criticas_discos/1TragicoYfugaz.png";
import tiempos1 from "../../assets/criticas_discos/2tiemposdeimpacto.png";
import tiempos2 from "../../assets/criticas_discos/2tiemposdeimpacto2.png";
import melancolic1 from "../../assets/criticas_discos/3melancolic-ok.png";
import melancolic2 from "../../assets/criticas_discos/3melancolic2.png";
import trance1 from "../../assets/criticas_discos/3trance.png";
import trance2 from "../../assets/criticas_discos/3trance2.png";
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
            <div className="container justify-content-center align-items-center text-center">
                <div className={`titulo_movil ${styles.titulo}`}>
                    <h1 className={`fw-bold ${styles.titulo}`}>BIOGRAFÍA Y CRITICAS</h1>
                </div>
            </div>
            <main className=" bg-black text-white">
                <div className="container p-3" style={{ fontSize: "18px", textAlign: "left" }}>

                    {/* Inicios */}
                    <section aria-labelledby="titulo-inicios">
                        <h2 id="titulo-inicios" className="visually-hidden">
                            Inicios de Sienna
                        </h2>
                        <p >
                            Ya desde pequeño Álex (29/04/92) mostraba sus inquietudes musicales.<br />
                            En 2008 y 2009, participa en el concurso infantil Veo Veo, donde queda segundo finalista en una de las ocasiones.
                            Vuelve a participar con 19 años en otro concurso de la televisión valenciana, así como en diferentes castings.
                        </p>
                    </section>

                    <br />
                    {/* Trágico y fugaz */}
                    <section>
                        <h2 id="titulo-tragico" className="h4 text-white">
                            2017 · Trágico y fugaz
                        </h2>

                        <p style={{ textAlign: 'justify' }}>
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
                                    className={styles.albumImage}
                                    alt="Crítica de Los 40 Principales del álbum Trágico y fugaz"
                                >
                                </img>
                            </button>

                        </div>
                    </section>

                    {/* Tiempos de impacto */}
                    <section>
                        <h2 id="titulo-tiempos" className="h4 text-white">
                            2020 · Tiempos de impacto
                        </h2>

                        <p style={{ textAlign: 'justify' }}>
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
                        <div className="d-flex align-items-center justify-content-center">
                            <button
                                type="button"
                                className={styles.botonImagen}
                                aria-label="Ampliar crítica de Cadena Ser del album Tiempos de Impacto"
                                onClick={() =>
                                    openModal(tiempos1, "Crítica de Cadena Ser del album Tiempos de Impacto")
                                }
                            >
                                <img src={tiempos1}
                                    className={styles.albumImage}
                                    alt="Crítica de Cadena Ser del album Tiempos de Impacto"
                                >
                                </img>
                            </button>


                            <button
                                type="button"
                                className={styles.botonImagen}
                                aria-label="Ampliar crítica de Música Zero del album Tiempos de Impacto"
                                onClick={() =>
                                    openModal(tiempos2, "Crítica de Música Zero del album Tiempos de Impacto")
                                }
                            >
                                <img src={tiempos2}
                                    className={styles.albumImage}
                                    alt="Crítica de Música Zero del album Tiempos de Impacto"
                                >
                                </img>
                            </button>
                        </div>
                    </section>

                    {/* Melancolic */}
                    <section>
                        <h2 id="titulo-tragico" className="h4 text-white">
                            2021 · Melancolic
                        </h2>

                        <p style={{ textAlign: 'justify' }}>
                            En 2021 lanza {" "}
                            <a href="https://www.siennaoficial.com/producto/album-melancolic/?v=04c19fa1e772"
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
                            con el transfondo importante de la salud mental. Destaca "Se me para el tiempo", "Quiero que aparezcas aquí" o "Cómo has podido".
                        </p>

                        <div className="d-flex align-items-center justify-content-center">
                            <button
                                type="button"
                                className={styles.botonImagen}
                                aria-label="Ampliar crítica de Cadena Ser del album Melancolic"
                                onClick={() =>
                                    openModal(melancolic1, "Crítica de Cadena Ser del album Melancolic")
                                }
                            >
                                <img src={melancolic1}
                                    className={styles.albumImage}
                                    alt="Crítica de Cadena Ser del album Melancolic"
                                >
                                </img>
                            </button>


                            <button
                                type="button"
                                className={styles.botonImagen}
                                aria-label="Ampliar crítica de CrazyMinds del album Melancolic"
                                onClick={() =>
                                    openModal(melancolic2, "Crítica de CrazyMinds del album Melancolic")
                                }
                            >
                                <img src={melancolic2}
                                    className={styles.albumImage}
                                    alt="Crítica de CrazyMinds del album Melancolic"
                                >
                                </img>
                            </button>
                        </div>
                    </section>

                    {/* Trance */}
                    <section>
                        <h2 id="titulo-trance" className="h4 text-white">
                            2024 · Trance
                        </h2>

                        <p style={{ textAlign: 'justify' }}>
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

                        <div className="d-flex align-items-center justify-content-center">
                            <button
                                type="button"
                                className={styles.botonImagen}
                                aria-label="Ampliar crítica de El Mundo de Tulsa del album Trance"
                                onClick={() =>
                                    openModal(trance1, "Crítica de El Mundo de Tulsa del album Trance")
                                }
                            >
                                <img src={trance1}
                                    className={styles.albumImage}
                                    alt="Crítica de El Mundo de Tulsa del album Trance"
                                >
                                </img>
                            </button>
                        </div>
                    </section>

                    {/* Lince */}
                    <section>
                        <h2 id="titulo-lince" className="h4 text-white">
                            2026 · Lince
                        </h2>

                        <p style={{ textAlign: 'justify' }}>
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
                            directo, consolidando su evolución tras Trance
                        </p>

                        <div className="d-flex align-items-center justify-content-center">
                            <button
                                type="button"
                                className={styles.botonImagen}
                                aria-label="Ampliar rítica de 100 Pop Español del album Lince"
                                onClick={() =>
                                    openModal(lince1, "Crítica de 100 Pop Español del album Lince")
                                }
                            >
                                <img src={lince1}
                                    className={styles.albumImage}
                                    alt="Crítica de 100 Pop Español del album Lince"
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
                                &times;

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