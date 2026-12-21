import React, { useState, useEffect } from "react";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import { Box } from "@mui/material";
import styles from "../Timeline/timeline.module.css";
import tragicoyfugaz from "../../assets/portadas_discos/portadatragicoyfugaz.jpg";
import melancolic from "../../assets/portadas_discos/portadamelancolic.jpeg";
import tiempos from "../../assets/portadas_discos/portadatiemposdeimpacto.jpg";
import trance from "../../assets/portadas_discos/portadatrance.jpg";
import portada_garra from "../../assets/Garra/portada_lince.jpg";

export const TimelineComponent = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detectar el tamaño de la pantalla
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  /**
   * Con esta función controlamos el contenido que queremos desplegar
   * @param {number} index
   */
  const handleDotClick = (index) => {
    if (!isMobile) {
      setSelectedItem(selectedItem === index ? null : index);
    }
  };

  /**
   * Array con la información de los discos
   */
  const timelineData = [
    {
      img: tragicoyfugaz,
      titulo: "2017 - Trágico y Fugaz",
      texto: "Sienna debuta con el álbum Trágico y Fugaz",
    },
    {
      img: tiempos,
      titulo: "2020 - Tiempos de impacto",
      texto: "Sienna ya forma parte del panorama musical en España",
    },
    {
      img: melancolic,
      titulo: "2021 - Melancolic",
      texto: "Se lanza Melancolic, una introspección a los sentimientos",
    },
    {
      img: trance,
      titulo: "2024 - Trance",
      texto:
        "Se publica Trance: un disco con nuevos sonidos donde se suelta la rabia más humana",
    },
    { img: portada_garra, titulo: "2026 - Lince", texto: "El álbum de Sienna más maduro y personal hasta la fecha" },
  ];

  const itemsOrdenados = [...timelineData].reverse();

  return (
    <Timeline
      position="alternate"
      aria-label="Línea de tiempo de la discografía de Sienna"
    >
      {itemsOrdenados.map((data, index) => {
        const indexPar = index % 2 === 0;
        const isExpanded = selectedItem === index;
        const contentId = `timeline-content-${index}`;

        return (
          <TimelineItem key={data.titulo}>
            <Box display="flex" flexDirection="column" alignItems="center">
              <TimelineDot
                component="button"
                type="button"
                disabled={isMobile}
                aria-expanded={!isMobile ? isExpanded : undefined}
                aria-controls={contentId}
                aria-label={
                  isMobile
                    ? data.titulo
                    : `${isExpanded ? "Contraer" : "Expandir"} detalles de ${data.titulo}`
                }
                onClick={() => handleDotClick(index)}
                sx={{
                  cursor: isMobile ? "default" : "pointer",
                  backgroundColor: isExpanded ? "blue" : "grey",
                  transition: "background-color 0.3s ease",
                  border: "none",
                  p: 0,
                  width: "20px",
                  height: "20px",
                  "&:focus-visible": {
                    outline: "2px solid #ff6b6b",
                    outlineOffset: "3px",
                  },
                  "@media (prefers-reduced-motion: reduce)": {
                    transition: "none",
                  },
                }}
              />
              {index < itemsOrdenados.length - 1 && (
                <TimelineConnector
                  aria-hidden="true"
                  sx={{
                    bgcolor: isExpanded ? "blue" : "secondary.main",
                    width: 5,
                  }}
                />
              )}
            </Box>
            <TimelineContent>
              <div
                id={contentId}
                aria-live="polite"
                className={`${indexPar ? styles.pares : styles.impares} ${isExpanded
                  ? indexPar
                    ? styles.expanded_right
                    : styles.expanded_left
                  : ""
                  }`}
              >
                {isExpanded ? (
                  <div className={styles.expandedContent}>
                    <img
                      src={data.img}
                      alt={`Portada del álbum ${data.titulo}`}
                      className={styles.image}
                    />
                    <br />
                    <p>
                      <strong>{data.titulo}</strong>
                    </p>
                    <p>{data.texto}</p>
                  </div>
                ) : (
                  <div>
                    <img
                      alt={`Portada del álbum ${data.titulo}`}
                      src={data.img}
                      className={styles.mini_image}
                    />
                    <p>{data.titulo}</p>
                    <p>{data.texto}</p>
                  </div>
                )}
              </div>
              <div
                aria-hidden="true"
                className={indexPar ? styles.arrow_left : styles.arrow_right}
              />
            </TimelineContent>
          </TimelineItem>
        );
      })}
    </Timeline>
  );
};