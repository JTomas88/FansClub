import Seo from "../../componentes/Seo/Seo";
import { Jumbotron } from "../../componentes/Jumbotron/Jumbotron";
import imgJumbo from "../../assets/imagenes_jumbotron/nuevo_jumbo1.jpeg";
import { Videos } from "../../componentes/Videos/Videos";
import { AgendaConciertos } from "../../componentes/AgendaConciertos/AgendaConciertos";
import styles from "./home.module.css";
import front_lince from "../../assets/Garra/portada_lince.jpg"


export const Home = () => {
    return (
        <>
            <Seo
                title="Home | Sienna Fans"
                description="Bienvenidx a la página de fans de Sienna."
            />
            <main className={styles.home}>
                <div>
                    <Jumbotron
                        titulo="-- SIENNA --"
                        imagenFondo={{
                            backgroundImage: `url(${imgJumbo})`,
                            backgroundPosition: "center 30%",
                        }}
                        referencia={"home"}
                    />
                    <section aria-labelledby="titulo-nuevo-album" className="d-flex justify-content-center mt-3">
                        <div>
                            <div>
                                <h3 className="text-center"> Nuevo álbum:</h3>
                                <h2 className="text-center" id="titulo-nuevo-album"> LINCE</h2>
                            </div>

                            <img src={front_lince} alt="Portada del álbum Lince de Sienna" className={styles.front_lince}></img>
                        </div>
                    </section>
                    <section aria-label="Agenda de conciertos" className="mt-5" >
                        <AgendaConciertos />
                    </section>
                    <section aria-label="Videos Album Lince" className="mt-3">
                        <Videos />
                    </section>
                </div>
            </main>
        </>
    );
};