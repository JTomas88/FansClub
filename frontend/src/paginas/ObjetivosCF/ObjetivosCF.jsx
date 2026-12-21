import { Jumbotron } from "../../componentes/Jumbotron/Jumbotron";
import styles from "./objetivoscf.module.css"
import Jumbo_Objetvos from "../../assets/imagenes_jumbotron/jumbo_lince2.jpeg"
import Seo from "../../componentes/Seo/Seo";

export const ObjetivosCF = () => {
    return (
        <>
            <Seo
                title="Objetivos | Sienna Fans"
                description="Aquí pudedes encontrar información sobre los objetivos del CF"
            />
            <div>
                <Jumbotron
                    imagenFondo={{
                        backgroundImage: `url(${Jumbo_Objetvos})`,
                        backgroundPosition: 'center 60%',
                    }}
                    subtitulo="que si tú lo prefieres me quedo aquí para siempre"
                    referencia="objetivos"
                />
                <section className={styles.objetivoscf} aria-labelledby="titulo-objetivos-cf">
                    <div className="text-center">
                        <h1 id="titulo-objetivos-cf" className="titulo">
                            OBJETIVOS CLUB FANS
                        </h1>
                    </div>

                    <div className="row mb-4">
                        <div className="col-12" >
                            <p>
                                Como el propio nombre indica, somos un grupo de gente a la que nos
                                gusta la música y letras que compone Sienna.
                            </p>
                            <p>
                                No solo somos fans de sus canciones, de sus letras que expresan y
                                las melodías que no podemos dejar de tararear, sino también de una
                                forma de ser y de trabajar.
                            </p>
                            <p>
                                Su persistencia y buen hacer en su profesión le están llevando a
                                tener una carrera musical ascendente, calculando la mezcla exacta
                                entre experimentar y no perder calidad musical.
                            </p>
                            <p>
                                Por eso nació este espacio, para tener un punto común donde poder
                                estar al tanto de su carrera musical y poder formar un núcleo duro
                                de apoyo.
                            </p>
                        </div>
                    </div>

                    <div className="row g-4">
                        <section className={`col-12 col-md-6 ${styles.columna}`} aria-labelledby="titulo-que-haremos" >
                            <h2 id="titulo-que-haremos" className="titulo">
                                ¿QUE HAREMOS?
                            </h2>
                            <div className={styles.que_haremos}>
                                <ul  >
                                    <li className={styles.decorador}>Dar a conocer la carrera musical de Sienna</li>
                                    <li className={styles.decorador}>Organizar actividades que ayuden a conseguir el objetivos anterior</li>
                                    <li className={styles.decorador}>Crear un servicio de información dirigido a los asociados</li>
                                    <li className={styles.decorador}>Manter la página activa y en continua mejora</li>
                                    <li className={styles.decorador}>Creación de actividades virtuales como encuestas o foros</li>
                                    <li className={styles.decorador}>Organizar actividades de reunión de los asociados con la finalidad de apoyo a Sienna</li>
                                </ul>
                            </div>
                        </section>

                        <section className={`col-12 col-md-6 ${styles.columna}`} aria-labelledby="titulo-entre-todos">
                            <h2 id="titulo-entre-todos" className="titulo">
                                ENTRE TODOS
                            </h2>
                            <div className={styles.entre_todos}>
                                <ul>
                                    <li className={styles.decorador}>Colaborar, en la medida de lo posible, en las actividades</li>
                                    <li className={styles.decorador}>Mantenerse activo en la actividad de la web (encuestas, foros, sorteos)</li>
                                    <li className={styles.decorador}>Mantener los datos del perfil actualizados</li>
                                    <br />
                                    <p style={{ fontSize: '16px' }}>...y sobre todo ! ! ! dar mucho apoyo al proyecto musical de Sienna</p>
                                </ul>
                            </div>

                        </section>
                    </div>
                </section>
            </div >
        </>
    );
}