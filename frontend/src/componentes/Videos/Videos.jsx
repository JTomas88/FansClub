import React, { useContext, useEffect, useState } from "react";
import styles from "../Videos/videos.module.css"
import img from "../../assets/Videos/15.png"

export const Videos = () => {
    const [enlaces, setEnlaces] = useState('');
    const [mostrarVideo, setMostrarVideo] = useState(false)
    const [esPantallaMovil, setEsPantallaMovil] = useState(false)

    const seleccionClick = (enlace) => {
        setEnlaces(enlace)
        setMostrarVideo(true);
    }

    /**
     * comprobarEsMovil: recibe el tamaño de una pantalla, concretamente si la pantalla es menor o igual a 768px
     * Devuelve true si la condición anterior se cumple
     * Se ejecuta comprobarEsMovil() se llama a sí mismo para obtener el tamaño de la pantalla cada vez que se ejecute el componente. 
     * window.addEventListener("resize", comprobarEsMovil) --> está pendiente de si se cambia el tamaño de la pantalla para volver a ejecutar lo anterior. 
     * return () => window.removeEventListener("resize", comprobarEsMovil) --> se elimina la escucha del addEventListener para que deje de estar pendiente
     * cuando el componente ya está cargado y sabe en qué tipo de pantalla estamos. 
     */
    useEffect(() => {
        const comprobarEsMovil = () => setEsPantallaMovil(window.matchMedia("(max-width: 768px").matches)
        comprobarEsMovil()
        window.addEventListener("resize", comprobarEsMovil)

        return () => window.removeEventListener("resize", comprobarEsMovil)
    }, [])

    return (
        <div className="container text-white mt-5">

            <div className={`titulo_movil ${styles.titulo} justify-content-center align-items-center d-flex mb-2`} >
                VIDEOS LINCE
            </div>

            {/* Acceso para pantalla móvil */}
            {esPantallaMovil ? (
                <div className={`container ${styles.vistaMovil}`}>
                    <div className="row" style={{ fontSize: "14px" }}>
                        <div className="col">
                            <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/SO7tO46Ks8o?si=2rqAmZbNYEwWLNv5")}> GARRRA || </a>
                            <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/aKX6ZVh0Q1w?si=DvaEDFvz9igKhwED")}> LOCO || </a>
                            <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/u7TkasvERbk?si=sI6OKuyhCxnxZkoh")}> AFILADO ||</a>
                            <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/wObLGAZFY60?si=BHJVb56KJKEOvCoM")}> VALOR ||</a><br></br>
                            <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/E1ROA8eN-GI?si=M6okKeFWzM9Kygav")}> X LOS SIGLOS DE LOS SIGLOS ||</a>
                            <a className={styles.enlace} onClick={() => seleccionClick('https://www.youtube.com/embed/CYIZz6KwHHo?si=FHqezg9cbfU_ohyE')}> LINCE || </a><br></br>
                            <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/rvU2LhKk388?si=OH2Y-WFsf6igmp6d")}> ESTO MATA A CUALQUIERA ||</a>
                            <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/Q3tcqOFRUNQ?si=00zn0uuQZGXXIqPT")}> CEMENTO || </a><br></br>
                            <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/q4CLMOUCP_o?si=TDFBzC0jKsU9xDcn")}> A.P.D.L.P. (con Alba Morena) || </a>
                            <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/QIgv89FWmuU?si=PpITey5BqquBmws-")}> BENDICE </a><br></br>
                            <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/JeWtUtL8IqM?si=SsGD7oCuUHQ_VbB5")}> VALÈNCIA (con La María) ||</a>
                        </div>
                    </div>

                    <div className="col-6">
                        {!mostrarVideo ? (
                            <div style={{ margin: '2%' }} className="d-flex justify-content-center align-items-center">
                                <img src={img} className={styles.foto}></img>
                            </div>
                        ) : (
                            <div className="d-flex justify-content-center align-items-center" style={{ margin: '20px 0' }}>
                                <iframe width="860" height="315" src={`${enlaces}?vq=hd1080`}
                                    title="Hola" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                            </div>
                        )}
                    </div>
                </div>

            ) : (

                <>
                    {/* Acceso para pantalla escritorio */}
                    <div className="row d-flex align-items-center justify-content-center">
                        <div className="col-4 text-center" style={{ fontSize: "15px" }}>
                            <ul >
                                <li> <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/SO7tO46Ks8o?si=2rqAmZbNYEwWLNv5")}> GARRRA  </a></li>
                                <li> <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/aKX6ZVh0Q1w?si=DvaEDFvz9igKhwED")}> LOCO </a></li>

                            </ul>
                        </div>
                    </div>
                    <div className="row d-flex align-items-center justify-content-center" style={{ fontSize: "15px" }}>
                        <div className="col-3">
                            <ul>
                                <li> <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/E1ROA8eN-GI?si=M6okKeFWzM9Kygav")}> X LOS SIGLOS DE LOS SIGLOS</a></li>
                                <li> <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/u7TkasvERbk?si=sI6OKuyhCxnxZkoh")}> AFILADO</a></li>
                                <li> <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/wObLGAZFY60?si=BHJVb56KJKEOvCoM")}> VALOR</a></li>
                            </ul>
                        </div>

                        {/* Contenedor imagen fondo // reproductor */}
                        <div className="col-6">
                            {!mostrarVideo ? (
                                <div style={{ margin: '20px 0' }} className="d-flex justify-content-center align-items-center">
                                    <img src={img} style={{ height: "315px", borderRadius: '20px', boxShadow: '4px 5px 5px rgb(239 239 239 / 17%)' }}></img>
                                </div>
                            ) : (
                                <div className="d-flex justify-content-center align-items-center" style={{ margin: '20px 0' }}>
                                    <iframe width="860" height="315" src={`${enlaces}?vq=hd1080`}
                                        title="Hola" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                            )}
                        </div>

                        <div className="col-3" >
                            <ul>
                                <li> <a className={styles.enlace} onClick={() => seleccionClick('https://www.youtube.com/embed/CYIZz6KwHHo?si=FHqezg9cbfU_ohyE')}> LINCE </a></li>
                                <li> <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/rvU2LhKk388?si=OH2Y-WFsf6igmp6d")}> ESTO MATA A CUALQUIERA</a></li>
                                <li> <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/q4CLMOUCP_o?si=TDFBzC0jKsU9xDcn")}> A.P.D.L.P. (con Alba Morena) </a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="row d-flex align-items-center justify-content-center" style={{ fontSize: "15px" }}>
                        <div className="col-4 text-center">
                            <ul>
                                <li> <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/JeWtUtL8IqM?si=SsGD7oCuUHQ_VbB5")}> VALÈNCIA (con La María)</a></li>
                                <li> <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/Q3tcqOFRUNQ?si=00zn0uuQZGXXIqPT")}> CEMENTO </a></li>
                                <li> <a className={styles.enlace} onClick={() => seleccionClick("https://www.youtube.com/embed/QIgv89FWmuU?si=PpITey5BqquBmws-")}> BENDICE </a></li>
                            </ul>
                        </div>
                    </div>
                </>
            )}






        </div>
    )
}