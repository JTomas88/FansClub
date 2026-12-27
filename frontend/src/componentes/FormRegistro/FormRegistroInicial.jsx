import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './formregistroinicial.module.css';
import { Context } from '../../store/AppContext';
import Seo from '../../componentes/Seo/Seo';

const STORAGE_EMAIL_KEY = 'sienna_login_email';

export const FormRegistroInicial = () => {
  const { actions } = useContext(Context);
  const navigate = useNavigate();

  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [checkActivo, setCheckActivo] = useState(false);
  const [enviando, setEnviando] = useState(false);

  // Valida los campos, crea el usuario en Supabase y en el backend, y redirige
  const registro = async (event) => {
    event.preventDefault();

    const emailLimpio = email.trim();
    const usuarioLimpio = username.trim();

    if (!emailLimpio || !usuarioLimpio || !password) {
      setError('Por favor, complete todos los datos requeridos');
      return;
    }
    setEnviando(true);
    setError('');

    try {
      // 1. Crear usuario en Supabase
      const user = await actions.registroSupabase(emailLimpio, password);
      if (!user || !user.id) {
        throw new Error('Error en el registro con Supabase.');
      }

      // 2. Crear usuario en backend enviando user.id de Supabase
      await actions.crear_usuario(
        emailLimpio,
        usuarioLimpio,
        password,
        user.id,
      );
      if (checkActivo) {
        try {
          localStorage.setItem(STORAGE_EMAIL_KEY, emailLimpio);
        } catch {}
      }

      // 3. Navegar a completar registro
      navigate('/completar-registro');
    } catch (error) {
      console.error(error);
      setError(error.message || 'Error en el proceso de registro');
    } finally {
      setEnviando(false);
    }
  };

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

  return (
    <>
      <Seo
        title='Login | Sienna Fans'
        description='Regístrate en la zona de Fans de Sienna.'
      />
      <main className='container'>
        <div className='d-flex flex-column justify-content-center align-items-center'>
          <h1 className={`${styles.titulo_contacto}`}>REGÍSTRATE</h1>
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
          onSubmit={registro}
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
                  id='inputEmail'
                  autoComplete='email'
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  required
                />
              </div>
            </div>
          </div>

          <div className='row'>
            <div className='col'>
              <div className='mb-3'>
                <label
                  htmlFor='inputUsuario'
                  className='form-label text-white '
                >
                  Nombre de usuario
                </label>
                <input
                  type='text'
                  className={`form-control ${styles.inputs}`}
                  id='inputUsuario'
                  autoComplete='username'
                  placeholder='Introduce un nombre de usuario'
                  onChange={(e) => setUsername(e.target.value)}
                  value={username}
                  required
                ></input>
              </div>
            </div>
          </div>

          <div className='row'>
            <div className='col'>
              <div className='mb-3'>
                <label
                  htmlFor='inputPassword'
                  className='form-label text-white'
                >
                  Contraseña
                </label>
                <input
                  type='password'
                  className={`form-control ${styles.inputs}`}
                  placeholder='Introduce una contraseña'
                  autoComplete='new-password'
                  id='inputPassword'
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  required
                ></input>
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
            {enviando ? 'Registrando...' : 'Registrarse'}
          </button>
          <div className='mt-3'>
            <span>
              ¿Ya tienes una cuenta?
              <Link
                to='/iniciosesion'
                className={`btn ms-3 ${styles.boton_iniciosesion}`}
              >
                Inicia sesión
              </Link>
            </span>
          </div>
        </form>
      </main>
    </>
  );
};
