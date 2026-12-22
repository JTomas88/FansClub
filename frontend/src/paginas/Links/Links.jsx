import { Jumbotron } from "../../componentes/Jumbotron/Jumbotron";
import styles from "./links.module.css"
import jumbo_links from "../../assets/imagenes_jumbotron/jumbo_lince3.jpeg"
import { FaInstagram } from "react-icons/fa";
import { TbTriangleInverted } from "react-icons/tb";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { FaSpotify } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";
import { FaSquareWhatsapp } from "react-icons/fa6";
import Seo from "../../componentes/Seo/Seo";



export const Links = () => {
  return (
    <>
      <Seo
        title="Links | Sienna Fans"
        description="Accede a cualquier red de Sienna o del club de fans."
      />
      <Jumbotron
        imagenFondo={{
          backgroundImage: `url(${jumbo_links})`,
          backgroundPosition: "center 25%",
        }}
        subtitulo={"hace falta valor, te juro que hace falta valor"}
        referencia={"links"}
      ></Jumbotron>

      <main className="container" >
        <div className="row mt-5">
          {/* Columna para los links oficiales de Sienna */}
          <div className="col-12 col-md-6 order-0 order-md-1 text-center mb-5">
            <h1 className="titulo">
              REDES OFICIALES DE SIENNA
            </h1>
            <div className="row mt-3">
              <div className="col d-flex flex-column align-items-center">
                <a href="https://www.siennaoficial.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Web Oficial (se abre en una nueva pestaña)"
                >
                  <TbTriangleInverted fontSize={"35"} color="#8f00ff" aria-hidden="true" />
                  <p>Web Oficial</p>
                </a>

              </div>
            </div>
            <div className="row">
              <div className="col d-flex flex-column align-items-center">
                <a
                  href="https://www.instagram.com/sienna______sienna/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Oficial (se abre en una nueva pestaña)"
                >

                  <FaInstagram fontSize={"30"} color="#8f00ff" aria-hidden="true" />
                  <p>Instagram</p>
                </a>

              </div>
              <div className="col d-flex flex-column align-items-center">
                <a
                  href="https://www.tiktok.com/@sienna______sienna"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok Oficial (se abre en una nueva pestaña)"

                >
                  <FaTiktok fontSize={"30"} color="#8f00ff" aria-hidden="true" />
                  <p>TikTok</p>
                </a>

              </div>
            </div>

            <div className="row">
              <div className="col d-flex flex-column align-items-center">
                <a href="https://x.com/sienna______a"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X Twitter Oficial (se abre en una nueva pestaña)"
                >
                  <FaXTwitter fontSize={"30"} color="#8f00ff" aria-hidden="true" />
                  <p>X</p>
                </a>

              </div>
              <div className="col d-flex flex-column align-items-center">
                <a
                  href="https://www.facebook.com/siennamusica"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Oficial (se abre en una nueva pestaña)"
                >
                  <FaFacebook fontSize={"30"} color="#8f00ff" aria-hidden="true" />
                  <p>Facebook</p>
                </a>

              </div>
            </div>

            <div className="row">
              <div className="col d-flex flex-column align-items-center">
                <a href="https://youtube.com/@siennamusica"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Canal Youtube Oficial (se abre en una nueva pestaña)"
                >
                  <FaYoutube fontSize={"30"} color="#8f00ff" aria-hidden="true" />
                  <p>Youtube</p>
                </a>

              </div>
              <div className="col d-flex flex-column align-items-center">
                <a
                  href="https://open.spotify.com/intl-es/artist/4PSNWFX3rYscMdKRp59uYA?si=YyzecQa0QQm9pVbNIobOCg"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Spotify de Sienna (se abre en una nueva pestaña)"
                >
                  <FaSpotify fontSize={"30"} color="#8f00ff" aria-hidden="true" />
                  <p>Spotify</p>
                </a>

              </div>
            </div>
          </div>

          {/* Columna para los links del Club de Fans */}
          <div className="col-12 col-md-6 order-0 order-md-1 text-center mb-5">
            <div className="row">
              <h1 className="titulo">
                REDES CLUB DE FANS
              </h1>
              <div className="row mt-3">
                <div className="col d-flex flex-column align-items-center">
                  <a href="https://chat.whatsapp.com/CPMAyjT33Jb6FeCO9FJQUR"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Comunidad Whatsapp del Club de Fans (se abre en una nueva pestaña)"
                  >
                    <FaSquareWhatsapp fontSize={"30"} color="#8f00ff" aria-hidden="true" />
                    <p>Comunidad Whatsapp</p>
                  </a>

                </div>
              </div>
              <div className="row mt-5">
                <div className="col d-flex flex-column align-items-center">
                  <a
                    href="https://www.instagram.com/sienna.fansclub/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram del Club de Fans (se abre en una nueva pestaña)"

                  >
                    <FaInstagram fontSize={"30"} color="#8f00ff" aria-hidden="true" />
                    <p>Instagram Sienna Fans Club</p>
                  </a>

                </div>
              </div>

              <div className="row mt-5">
                <div className="col d-flex flex-column align-items-center">
                  <a
                    href="https://www.tiktok.com/@sienna.fansclub"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok Sienna Fans Club (se abre en una nueva pestaña)"

                  >
                    <FaTiktok fontSize={"30"} color="#8f00ff" aria-hidden="true" />
                    <p>TikTok Sienna Fans Club</p>
                  </a>

                </div>
              </div>
            </div>
          </div>
        </div>
      </main >
    </>
  );
}