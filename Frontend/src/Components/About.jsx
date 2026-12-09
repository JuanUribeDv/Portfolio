import '../Styles/about.css'

function About() {
  return (
    <section id="sobre-mi" className="section about">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Sobre mí</p>
        </div>
        <div className="about__grid">
          <div className="card about__bio">
            <p>
              Estudiante de la Corporación
              Universitaria de Sabaneta «Unisabaneta». Soy un desarrollador web
              junior con pasión por crear experiencias digitales atractivas y
              funcionales.
            </p>
            <p>
              Me estoy concentrando en el desarrollo full-stack, utilizando
              tecnologías como HTML, CSS, JavaScript React para construir
              interfaces de usuario intuitivas y responsivas, junto con bases de datos MySQL, PostgreSQL, Firebase y Supabase.
            </p>
            <p>
              Mi objetivo es generar valor y desarrollarme profesionalemte en el campo de la programación, contribuyendo a proyectos innovadores y
              desafiantes.
            </p>
          </div>

          <aside className="about__facts">
            <div className="fact">
              <span className="fact__label">Ubicación</span>
              <span className="fact__value">Sabaneta, Colombia</span>
            </div>
            <div className="fact">
              <span className="fact__label">Enfoque</span>
              <span className="fact__value">Desarrollo Full-Stack</span>
            </div>
            <div className="fact">
              <span className="fact__label">Formación</span>
              <span className="fact__value">Unisabaneta</span>
            </div>
            <div className="fact">
              <span className="fact__label">Estado</span>
              <span className="fact__value fact__value--available">
                <span className="fact__dot" /> Disponible para práctica empresarial para el periodo 2027-01
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default About
