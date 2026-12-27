import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from '../FormInicioSesion/forminiciosesion.module.css';
import { Context } from '../../store/AppContext';
import Seo from '../../componentes/Seo/Seo';

const STORAGE_EMAIL_KEY = 'sienna_login_email';

export const FormInicioSesion = () => {
  const { actions } = useContext(Context);
  const navigate = useNavigate();

  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [checkActivo, setCheckActivo] = useState(false);
  const [enviando, setEnviando] = useState(false);

  // Recupera el correo guardado al montar el componente para marcar "Recordar mi correo"
  useEffect(() => {
    try {
      const emailGuardado = localStorage.getItem(STORAGE_EMAIL_KEY);
      if (emailGuardado) {
        setEmail(emailGuardado);
        setCheckActivo(true);
      }
    } catch {
      localStorage.removeItem(STORAGE_EMAIL_KEY);
    }
  }, []);

  // Actualiza el checkbox y guarda o borra el correo en localStorage según corresponda
  const handleCheckboxChange = (e) => {
    const marcado = e.target.checked;
    setCheckActivo(marcado);
    try {
      if (marcado && email.trim()) {
        localStorage.setItem(STORAGE_EMAIL_KEY, email.trim());
      } else {
        localStorage.removeItem(STORAGE_EMAIL_KEY);
      }
    } catch {}
  };

  // Valida el formulario, envía las credenciales y redirige según el rol del usuario
  const login = async (event) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      setError('Por favor, completa todos los datos requeridos');
      return;
    }
    setEnviando(true);
    setError('');

    try {
      const datoUsuario = await actions.login(email.trim(), password);
      if (datoUsuario?.token && datoUsuario?.email === email.trim()) {
        if (checkActivo) {
          localStorage.setItem(STORAGE_EMAIL_KEY, datoUsuario.email);
        }
        if (datoUsuario.rol === 'usuario') {
          navigate('/');
          return;
        }
        if (datoUsuario.rol === 'admin') {
          navigate('/admin');
          return;
        }
      }
      setError(
        'Los datos ingresados no coinciden con los de un usuario registrado',
      );
    } catch {
      setError('Error al acceder. Inténtalo de nuevo');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <Seo
        title='Login | Sienna Fans'
        description='Inicia sesión en la zona de Fans de Sienna.'
      />
      <main className='container'>
        <div className='d-flex flex-column justify-content-center align-items-center'>
          <h1 className={`${styles.titulo_contacto}`}>INICIA SESIÓN</h1>
          <p
            className={styles.advertencia}
            role='note'
          >
            Proyecto de demostración: utiliza datos ficticios y no introduzcas
            contraseñas reales.
          </p>
        </div>

        <form
          className={`${styles.boxFormulario} text-center p-4`}
          onSubmit={login}
          noValidate
        >
          {error && (
            <div
              className='alert alert-danger'
              style={{ fontSize: '16px' }}
              role='alert'
              aria-live='assertive'
            >
              {error}
            </div>
          )}
          <div className='row'>
            <div className='col'>
              <div className='mb-3'>
                <label
                  htmlFor='inputEmail'
                  className='form-label text-white'
                >
                  Correo Electronico
                </label>
                <input
                  type='email'
                  className={`form-control ${styles.inputs}`}
                  placeholder='Introduce tu correo electrónico'
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete='email'
                  value={email}
                  id='inputEmail'
                  required
                />
              </div>
            </div>
          </div>

          <div className='row '>
            <div className='col'>
              <div className='mb-3 '>
                <label
                  htmlFor='inputPassword'
                  className='form-label text-white'
                >
                  Contraseña
                </label>
                <input
                  type='password'
                  className={`form-control ${styles.inputs}`}
                  placeholder='Introduce tu contraseña'
                  autoComplete='current-password'
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  id='inputPassword'
                  required
                />
              </div>
            </div>
          </div>

          <div className='row'>
            <div className='col'>
              <div className='mb-3 d-flex justify-content-center align-items-center gap-2'>
                <input
                  type='checkbox'
                  className='form-check-input '
                  id='recordarDatos'
                  checked={checkActivo}
                  onChange={handleCheckboxChange}
                />
                <label
                  className='form-check-label text-white '
                  htmlFor='recordarDatos'
                >
                  Recordar mi correo
                </label>
              </div>
            </div>
          </div>

          <button
            type='submit'
            className='btn botones'
            disabled={enviando}
          >
            {enviando ? 'Enviando...' : 'Enviar'}
          </button>
          {/* Boton de registro */}
          <div className='mt-3'>
            <span>
              ¿Aún no te has registrado?
              <Link
                to='/registro'
                className={`btn ms-3 ${styles.boton_registro}`}
              >
                Regístrate
              </Link>
            </span>
          </div>
        </form>
      </main>
    </>
  );
};
