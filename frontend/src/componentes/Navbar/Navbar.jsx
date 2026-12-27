import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Context } from '../../store/AppContext';
import styles from '../Navbar/navbar.module.css';
import { BsExclamationTriangle } from 'react-icons/bs';

export const Navbar = () => {
  const { store, actions } = useContext(Context);
  const [datoUsuario, setDatoUsuario] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    setDatoUsuario(JSON.parse(localStorage.getItem('loginData')));
    setDatoUsuario(JSON.parse(localStorage.getItem('userData')));
  }, [store.userData]);

  const irLogin = () => {
    navigate('/inicioSesion');
  };

  const irRegistro = () => {
    navigate('/registro');
  };

  // Función para contraer el menú
  const closeNavbar = () => {
    const navbar = document.getElementById('navbarSupportedContent');
    if (navbar && navbar.classList.contains('show')) {
      navbar.classList.remove('show');
    }
  };

  const logout = () => {};

  return (
    <nav
      className={`navbar navbar-expand-lg bg-body-tertiary ${styles.enlaces}`}
    >
      <div className='container-fluid'>
        <Link
          className='navbar-brand'
          style={{ marginLeft: '2%', fontSize: '25px', fontWeight: 'bold' }}
          to='/'
          onClick={closeNavbar}
        >
          Sienna Fans Club
        </Link>
        <button
          className='navbar-toggler'
          type='button'
          data-bs-toggle='collapse'
          data-bs-target='#navbarSupportedContent'
          aria-controls='navbarSupportedContent'
          aria-expanded='false'
          aria-label='Toggle navigation'
        >
          <span className='navbar-toggler-icon'></span>
        </button>
        <div
          className='collapse navbar-collapse'
          id='navbarSupportedContent'
        >
          <ul className='navbar-nav me-auto mb-2 mb-lg-0'>
            <li
              className='nav-item'
              style={{ fontSize: '18px' }}
            >
              <Link
                className='nav-link'
                to='/quienessienna'
                onClick={closeNavbar}
              >
                Quién es Sienna
              </Link>
            </li>
            <li
              className='nav-item'
              style={{ fontSize: '18px' }}
            >
              <Link
                className='nav-link'
                to='/objetivoscf'
                onClick={closeNavbar}
              >
                Objetivos CF
              </Link>
            </li>

            <li
              className='nav-item'
              style={{ fontSize: '18px' }}
            >
              <Link
                className='nav-link'
                to='/contacto'
                onClick={closeNavbar}
              >
                Contacto
              </Link>
            </li>

            {/* Nueva zona fan */}
            <li
              className='nav-item dropdown'
              style={{ fontSize: '18px' }}
            >
              <a
                className='nav-link dropdown-toggle'
                href='#'
                role='button'
                data-bs-toggle='dropdown'
                aria-expanded='false'
              >
                ZONA FAN
              </a>
              <ul className='dropdown-menu'>
                {datoUsuario?.token ? (
                  <>
                    <li>
                      <Link
                        to='/galeriasfotos'
                        className='dropdown-item'
                        style={{ fontSize: '18px' }}
                        onClick={closeNavbar}
                      >
                        Fotos
                      </Link>
                    </li>
                    <li>
                      <Link
                        to='/entrevistas'
                        className='dropdown-item'
                        style={{ fontSize: '18px' }}
                        onClick={closeNavbar}
                      >
                        Entrevistas
                      </Link>
                    </li>
                    <li>
                      <Link
                        to='/sorteos'
                        className='dropdown-item'
                        style={{ fontSize: '18px' }}
                        onClick={closeNavbar}
                      >
                        Sorteos
                      </Link>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <button
                        type='button'
                        className='dropdown-item'
                        style={{ fontSize: '18px' }}
                        data-bs-toggle='modal'
                        data-bs-target='#advertenciaLogin'
                        onClick={closeNavbar}
                      >
                        Fotos
                      </button>
                    </li>
                    <li>
                      <button
                        type='button'
                        className='dropdown-item'
                        style={{ fontSize: '18px' }}
                        data-bs-toggle='modal'
                        data-bs-target='#advertenciaLogin'
                        onClick={closeNavbar}
                      >
                        Entrevistas
                      </button>
                    </li>
                    <li>
                      <button
                        type='button'
                        className='dropdown-item'
                        style={{ fontSize: '18px' }}
                        data-bs-toggle='modal'
                        data-bs-target='#advertenciaLogin'
                        onClick={closeNavbar}
                      >
                        Sorteos
                      </button>
                    </li>
                  </>
                )}
              </ul>
            </li>

            {datoUsuario?.rol === 'admin' ? (
              <li className='nav-item'>
                <Link
                  className='nav-link'
                  to='/admin'
                  style={{ color: 'red' }}
                >
                  ADMIN
                </Link>
              </li>
            ) : (
              <></>
            )}
          </ul>

          {datoUsuario?.token ? (
            <li
              className='dropdown'
              style={{ color: 'black', listStyle: 'none' }}
            >
              <button
                type='button'
                className={`${styles.font_name} btn dropdown-toggle fs-5`}
                data-bs-toggle='dropdown'
                aria-expanded='false'
              >
                {datoUsuario.username}
              </button>
              <ul className='dropdown-menu'>
                <Link
                  to='/completar-registro'
                  className={styles.mi_perfil}
                >
                  <li className='dropdown-item'>Mi perfil</li>
                </Link>

                <li
                  className='dropdown-item'
                  onClick={() => logout()}
                >
                  {' '}
                  Salir{' '}
                </li>
              </ul>
            </li>
          ) : (
            <div className={styles.login_signup}>
              <Link to='/inicioSesion'>
                <button
                  type='button'
                  className={`btn btn-sm ${styles.btn_nav}`}
                  onClick={closeNavbar}
                >
                  ENTRAR
                </button>
              </Link>

              <Link to='/registro'>
                <button
                  type='button'
                  className={`btn btn-sm ${styles.btn_nav}`}
                  onClick={closeNavbar}
                >
                  REGÍSTRATE
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Modal para redirigir al usuario si no esta registrado */}
      <>
        <div
          className='modal fade'
          id='advertenciaLogin'
          tabIndex='-1'
          aria-labelledby='exampleModalLabel'
          aria-hidden='true'
        >
          <div className='modal-dialog'>
            <div className='modal-content'>
              <div className='modal-header d-flex align-items-center'>
                <h1
                  className='modal-title text-dark'
                  style={{ fontSize: '30px', marginLeft: '210px' }}
                  id='exampleModalLabel'
                >
                  <BsExclamationTriangle />
                </h1>
                <button
                  type='button'
                  className='btn-close'
                  data-bs-dismiss='modal'
                  aria-label='Close'
                ></button>
              </div>
              <div className='modal-body text-dark fs-5'>
                Para poder acceder a este contenido debes iniciar sesión o
                registrarte:
              </div>
              <div className='modal-footer d-flex justify-content-center'>
                <button
                  type='button'
                  onClick={() => irLogin()}
                  className='btn btn-primary'
                  data-bs-dismiss='modal'
                >
                  Iniciar Sesion
                </button>
                <button
                  type='button'
                  onClick={() => irRegistro()}
                  className='btn btn-primary'
                  data-bs-dismiss='modal'
                >
                  Registrarse
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    </nav>
  );
};
