import { Link } from 'react-router-dom'
import styles from './Home.module.css'
import { articulos } from '../data/articulos'
import { servicios } from '../data/servicios'

function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroContenido}>
          <div className={styles.heroTexto}>
            <span className={styles.eyebrowOscuro}>Cirugía General · Tijuana</span>
            <h1>Cirugía con precisión y atención humana.</h1>
            <p>Valoración, tratamiento quirúrgico y seguimiento con información clara durante cada etapa del proceso.</p>
            <div className={styles.heroAcciones}>
              <Link to="/contacto" className={styles.botonPrincipal}>Solicitar valoración ↗</Link>
              <Link to="/cirugia-general" className={styles.botonSecundario}>Conocer procedimientos →</Link>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <img src="/doc3.webp" alt="Dr. Edwin García Garrido, Cirujano General en Tijuana" width="900" height="600" fetchPriority="high" />
          </div>
        </div>
      </section>
      <section className={styles.credenciales} aria-label="Información profesional">
        <div><small>Especialidad</small><strong>Cirugía General</strong></div>
        <div><small>Certificación</small><strong>Consejo Mexicano de Cirugía General</strong></div>
        <div><small>Consulta privada</small><strong>Torre Médica Otay</strong></div>
      </section>
      <section className={styles.servicios}>
        <div className={styles.sectionHead}>
          <div><span className={styles.eyebrowOscuro}>Áreas de atención</span><h2>Procedimientos quirúrgicos</h2></div>
          <p>Valoración individual de cada padecimiento y orientación sobre las opciones de tratamiento.</p>
        </div>
        <div className={styles.serviciosLista}>
          {servicios.map((servicio, index) => (
            <Link to={`/${servicio.slug}`} className={styles.servicioFila} key={servicio.slug}>
              <span className={styles.servicioNumero}>{String(index + 1).padStart(2, '0')}</span>
              <h3>{servicio.titulo}</h3>
              <p>{servicio.resumen}</p>
              <span className={styles.servicioArrow} aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
        <Link to="/cirugia-general" className={styles.verTodos}>Conocer todas las áreas de atención →</Link>
      </section>
      <section className={styles.presentacion}>
        <img src="/doc2.jpeg" alt="Dr. Edwin García Garrido" loading="lazy" />
        <div className={styles.perfilTexto}>
          <span className={styles.eyebrowOscuro}>Perfil profesional</span>
          <h2>Dr. Edwin García Garrido</h2>
          <p>Médico especialista en Cirugía General, certificado por el Consejo Mexicano de Cirugía General, con consulta privada en Tijuana.</p>
          <Link to="/dr-edwin-garcia-garrido" className={styles.botonSecundario}>Conocer trayectoria →</Link>
        </div>
      </section>
      <section className={styles.enfoque}>
        <div><span className={styles.eyebrowOscuro}>Enfoque quirúrgico</span><h2>Cirugía mínimamente invasiva</h2><p>La elección de la técnica quirúrgica, incluida la laparoscopia cuando está indicada, depende de la valoración de cada paciente.</p><Link to="/cirugia-general" className={styles.botonSecundario}>Conocer más →</Link></div>
        <picture><source media="(max-width: 600px)" srcSet="/fondo-inicio-mobile.webp" /><img src="/fondo-inicio.webp" alt="" loading="lazy" width="1920" height="1280" /></picture>
      </section>

      <section className={`${styles.ubicacion} seccion`}>
        <div className={`contenedor ${styles.ubicacionGrid}`}>
          <div className={styles.ubicacionInfo}>
            <span className={styles.eyebrowOscuro}>Consulta privada</span>
            <h2>Torre Médica<br />Otay</h2>
            <div className={styles.ubicacionLinea} aria-hidden="true" />
            <p>Aeropuerto 16000, La Pechuga,<br />22425 Tijuana, Baja California.</p>
            <div className={styles.contactoMini}>
              <span>Contacto</span>
              <a href="mailto:dr.edwin.cirugia@gmail.com">dr.edwin.cirugia@gmail.com</a>
            </div>
            <Link to="/contacto" className={styles.botonOscuro}>Consultar disponibilidad</Link>
          </div>
          <div className={styles.mapaWrap}>
            <div className={styles.mapa}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d440.00078511281515!2d-116.95267333328579!3d32.53147709553132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80d947003fc16575%3A0xaa3bdfc3905b9312!2sTorre%20M%C3%A9dica%20Otay!5e0!3m2!1ses!2smx!4v1786228442649!5m2!1ses!2smx"
                width="100%"
                height="480"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación del consultorio del Dr. Edwin García Garrido"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.blog} seccion`}>
        <div className="contenedor">
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.eyebrowOscuro}>Información para pacientes</span>
              <h2>Temas de salud</h2>
            </div>
            <p>Información general para comprender algunos padecimientos y saber cuándo una valoración médica puede ser necesaria.</p>
          </div>
          <div className={styles.articulosLista}>
            {articulos.map((art, index) => (
              <Link key={art.slug} to={`/blog/${art.slug}`} className={styles.articulo}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{art.titulo}</h3>
                <p>{art.resumen}</p>
                <i aria-hidden="true">→</i>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={`contenedor ${styles.ctaGrid}`}>
          <div>
            <span className={styles.eyebrow}>Consulta privada · Tijuana</span>
            <h2>¿Necesitas una valoración quirúrgica?</h2>
          </div>
          <Link to="/contacto" className={styles.ctaBoton}>Consultar disponibilidad <span>→</span></Link>
        </div>
      </section>
    </>
  )
}

export default Home
