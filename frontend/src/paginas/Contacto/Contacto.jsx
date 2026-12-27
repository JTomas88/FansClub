import { useContext, useEffect, useState } from 'react';
import { Context } from '../../store/AppContext';
import styles from '../Contacto/contacto.module.css';
import { Jumbotron } from '../../componentes/Jumbotron/Jumbotron';
import Jumbo_contacto from '../../assets/imagenes_jumbotron/jumbo_lince4.jpeg';
import Seo from '../../componentes/Seo/Seo';
import { BsExclamationTriangle } from 'react-icons/bs';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const Contacto = () => {
  const { store, actions } = useContext(Context);

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [errorEmail, setErrorEmail] = useState('');
  const [asunto, setAsunto] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [aceptado, setAceptado] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [datoUsuario, setDatoUsuario] = useState(null);
  const [modalAviso, setModalAviso] = useState({
    abierta: false,
    tipo: 'warning',
    mensaje: '',
  });
  const emailTrim = email.trim();
  const formularioValido =
    nombre.trim().length > 0 &&
    emailTrim.length > 0 &&
    emailRegex.test(emailTrim) &&
    asunto.trim().length > 0 &&
    mensaje.trim().length > 0;

  useEffect(() => {
    const userData = localStorage.getItem('userData');
    setDatoUsuario(userData ? JSON.parse(userData) : null);
  }, [store.userData]);

  useEffect(() => {
    if (datoUsuario?.id) {
      actions.obtenerUsuarioPorId(datoUsuario.id);
      if (datoUsuario.email) {
        setEmail(datoUsuario.email);
      }
    }
  }, [datoUsuario?.id, datoUsuario?.email, datoUsuario?.token]);

  useEffect(() => {
    if (!formularioValido && aceptado) {
      setAceptado(false);
    }
  }, [formularioValido, aceptado]);

  useEffect(() => {
    if (!modalAviso.abierta) return;

    const manejarTecla = (evento) => {
      if (evento.key === 'Escape') {
        cerrarModal();
      }
    };
    window.addEventListener('keydown', manejarTecla);
    return () => window.removeEventListener('keydown', manejarTecla);
  }, [modalAviso.abierta]);

  const resetForm = () => {
    setNombre('');
    setEmail('');
    setAsunto('');
    setMensaje('');
    setAceptado(false);
  };

  const cerrarModal = () => {
    setModalAviso((prev) => ({ ...prev, abierta: false }));
  };

  const validarEmail = () => {
    const valor = email.trim();
    if (!valor) {
      setErrorEmail('');
      return;
    }
    setErrorEmail(
      emailRegex.test(valor)
        ? ''
        : 'Introduce un correo válido (ejemplo: nombre@dominio.com).',
    );
  };

  const checkeado = () => {
    setAceptado((prev) => !prev);
  };

  const enviarDatos = async (evento) => {
    evento.preventDefault();

    if (!formularioValido) {
      setModalAviso({
        abierta: true,
        tipo: 'warning',
        mensaje: 'Se deben completar todos los datos correctamente.',
      });
      return;
    }
    setEnviando(true);
    try {
      const respuesta = await actions.send_email(
        nombre,
        email,
        asunto,
        mensaje,
      );
      if (respuesta === false) {
        throw new Error('Error al enviar el correo');
      }
      resetForm();
      setModalAviso({
        abierta: true,
        tipo: 'success',
        mensaje:
          'Se ha enviado tu mensaje. Recibirás respuesta en tu correo electrónico.',
      });
    } catch (error) {
      console.error('Error: ', error);
      setModalAviso({
        abierta: true,
        tipo: 'error',
        mensaje:
          'No se ha podido enviar el mensaje. Inténtalo de nuevo más tarde.',
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <Seo
        title='Contacto | Sienna Fans'
        description='Puedes hacernos llegar tus sugerencias o cualquier consulta.'
      />
      <Jumbotron
        imagenFondo={{
          backgroundImage: `url(${Jumbo_contacto})`,
          backgroundPosition: 'center 25%',
        }}
        subtitulo={'si todo estaba escrito, elijo yo el camino'}
        referencia={'contacto'}
      ></Jumbotron>

      <main className='container'>
        <div className='d-flex flex-column justify-content-center align-items-center'>
          <h1 className={`${styles.titulo_contacto}`}>
            FORMULARIO DE CONTACTO
          </h1>
          <p>
            Puedes hacernos llegar tus sugerencias completando los siguientes
            datos
          </p>
        </div>
        <form
          className='container'
          onSubmit={(evento) =>
            enviarDatos(evento, nombre, email, asunto, mensaje)
          }
        >
          <div className='row'>
            <div className='col'>
              <div className='mb-3'>
                <label
                  htmlFor='nombre'
                  className={`form-label ${styles.label_contacto}`}
                >
                  Nombre
                </label>
                <input
                  type='text'
                  className='form-control'
                  id='nombre'
                  placeholder='Escribe tu nombre'
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </div>
            </div>
            <div className='col'>
              <div className='mb-3'>
                <label
                  htmlFor='email'
                  className={`form-label ${styles.label_contacto}`}
                >
                  Email
                </label>
                <input
                  type='email'
                  className='form-control'
                  id='email'
                  aria-describedby='emailHelp emailError'
                  aria-invalid={Boolean(errorEmail)}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorEmail) setErrorEmail('');
                  }}
                  onBlur={validarEmail}
                  placeholder='Escribe tu correo electrónico'
                />
                {errorEmail && (
                  <div
                    id='emailError'
                    role='alert'
                    style={{
                      color: '#ff6b6b',
                      fontSize: '14px',
                      marginTop: '4px',
                    }}
                  >
                    {errorEmail}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className='mb-3'>
            <label
              htmlFor='asunto'
              className={`form-label ${styles.label_contacto}`}
            >
              Asunto
            </label>
            <input
              type='text'
              className='form-control'
              id='asunto'
              placeholder='Asunto'
              onChange={(e) => setAsunto(e.target.value)}
              value={asunto}
            />
          </div>

          <div className='mb-3'>
            <label
              htmlFor='mensaje'
              className={`form-label ${styles.label_contacto}`}
            >
              Mensaje
            </label>
            <textarea
              cols={30}
              rows={5}
              className='form-control'
              id='mensaje'
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder='Escribe aquí tu sugerencia'
            />
          </div>

          <div className='mb-3 form-check  text-center'>
            <input
              type='checkbox'
              className='form-check-input me-2'
              id='CheckPrivacidad'
              disabled={!formularioValido || enviando}
              P
              onChange={checkeado}
              checked={aceptado}
            />
            <label
              htmlFor='CheckPrivacidad'
              className={`form-check-label ${styles.label_contacto}`}
            >
              Acepto la política de privacidad de datos
            </label>
            {!formularioValido && (
              <div
                role='status'
                aria-live='polite'
                style={{ color: '#cccccc', fontSize: '14px', marginTop: '6px' }}
              >
                Completa todos los campos y un email válido para activar la
                casilla.
              </div>
            )}
          </div>
          <div className='text-center'>
            <button
              type='submit'
              disabled={!formularioValido || !aceptado}
              className={`${styles.botonEnviar} btn`}
            >
              Enviar
            </button>
          </div>
        </form>
      </main>
      {modalAviso.abierta && (
        <>
          <div className='modal-backdrop fade show'></div>
          <div
            className='modal fade show d-block'
            id='avisoContacto'
            tabIndex='-1'
            aria-labelledby='exampleModalLabel'
            aria-modal='true'
            role='dialog'
            onClick={cerrarModal}
          >
            <div
              className='modal-dialog'
              onClick={(e) => e.stopPropagation()}
            >
              <div className='modal-content'>
                <div className='modal-header d-flex align-items-center'>
                  <h1
                    className='modal-title text-dark'
                    style={{ fontSize: '30px', marginLeft: '210px' }}
                    id='exampleModalLabel'
                  >
                    <BsExclamationTriangle aria-hidden='true' />
                  </h1>
                  <button
                    type='button'
                    className='btn-close'
                    aria-label='Close'
                    onClick={cerrarModal}
                  ></button>
                </div>
                <div className='modal-body text-dark fs-5'>
                  {modalAviso.mensaje}
                </div>
                <div className='modal-footer d-flex justify-content-center'>
                  <button
                    type='button'
                    onClick={cerrarModal}
                    className='btn btn-primary'
                  >
                    Aceptar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};
