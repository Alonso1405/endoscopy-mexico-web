import {
  Menu,
  X,
  ArrowRight,
  Stethoscope,
  Settings,
  CalendarCheck,
  ShieldCheck,
  Microscope,
  Wrench,
  Activity,
  ChevronRight,
  Download,
  Search,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const ios = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;

    setIsIOS(ios);
    setIsInstalled(standalone);

    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (isIOS) {
      window.alert(
        "Para instalar ENDOSCOPY DE MÉXICO en tu iPhone:\\n\\n" +
          "1. Abre esta página en Safari.\\n" +
          "2. Pulsa el botón Compartir.\\n" +
          "3. Selecciona 'Agregar a pantalla de inicio'.\\n" +
          "4. Pulsa 'Agregar'.",
      );
      return;
    }

    if (!installPrompt) {
      window.alert(
        "La instalación no está disponible en este momento. " +
          "Abre la página en Chrome o Edge y comprueba que esté publicada con HTTPS.",
      );
      return;
    }

    installPrompt.prompt();
    const result = await installPrompt.userChoice;

    if (result?.outcome === "accepted") {
      setIsInstalled(true);
    }

    setInstallPrompt(null);
  };

  const servicios = [
    {
      icon: <Wrench size={32} />,
      titulo: "Reparación de equipos",
      descripcion:
        "Diagnóstico, mantenimiento preventivo y correctivo, así como reparación especializada de equipos de endoscopia.",
      numero: "01",
    },
    {
      icon: <CalendarCheck size={32} />,
      titulo: "Renta de equipos",
      descripcion:
        "Disponibilidad de equipos de endoscopia en renta para clínicas, hospitales y profesionales de la salud.",
      numero: "02",
    },
    {
      icon: <Stethoscope size={32} />,
      titulo: "Venta de equipos",
      descripcion:
        "Comercialización de equipos de endoscopia, instrumental y tecnología médica especializada.",
      numero: "03",
    },
  ];

  function ShoppingCartIcon() {
    return <Stethoscope size={32} />;
  }

  const whatsapp = "https://wa.me/525525028960";

  const [busquedaModelo, setBusquedaModelo] = useState("");

  const marcasEquipos = [
    {
      nombre: "PENTAX MEDICAL",
      logo: "/img/marcas/pentax.png",
      modelos: [
        "EG-2901",
        "EG-2900",
        "EG-2731",
        "EG-2990K",
        "EG-2990i",
        "EC-3872TLK",
        "EC-3890Li",
        "ED-3410",
        "EC-3830LK",
        "EG-3470K",
        "EC-3830L",
      ],
      descripcion: "Equipos de endoscopia Pentax.",
      color: "pentax",
    },
    {
      nombre: "OLYMPUS",
      logo: "/img/marcas/olympus.png",
      modelos: [
        "GIF-100",
        "GIF-130",
        "GIF-140",
        "GIF-Q140",
        "GIF-150",
        "GIF-Q150",
        "GIF-160",
        "GIF-Q160",
        "GIF-H170",
        "GIF-H180",
        "GIF-Q180",
        "GIF-HQ190",
        "CF-100",
        "CF-130",
        "CF-140",
        "CF-150",
        "CF-Q150",
        "CF-160",
        "CF-Q160",
        "CF-H170",
        "CF-H180",
        "CF-Q180",
        "TJF-100",
        "TJF-130",
        "TJF-140",
        "TJF-150",
        "TJF-160",
        "TJF-170",
        "TJF-Q180",
        "TJF-Q190",
      ],
      descripcion: "Gastroscopios, colonoscopios y duodenoscopios Olympus.",
      color: "olympus",
    },
    {
      nombre: "FUJINON",
      logo: "/img/marcas/fujinon.png",
      modelos: [
        "EG-250",
        "EG-450WR",
        "EG-530WR",
        "EG-590WR",
        "EG-590ZW",
        "EG-600WR",
        "EG-760Z",
        "EG-760R",
        "EC-201WL",
        "EC-250WL",
        "EC-450LS",
        "EC-530LS",
        "EC-530DL",
        "EC-530WL",
        "EC-530HL",
        "EC-590ZW",
        "EC-600",
        "EC-590WL",
        "EC-600WL",
        "EC-600HL",
        "ED-530XT",
        "EB-530",
        "EB-580",
      ],
      descripcion: "Equipos de endoscopia Fujinon.",
      color: "fujinon",
    },
  ];

  const marcasFiltradas = marcasEquipos
    .map((marca) => ({
      ...marca,
      modelos: marca.modelos.filter((modelo) =>
        `${marca.nombre} ${modelo}`
          .toLowerCase()
          .includes(busquedaModelo.trim().toLowerCase()),
      ),
    }))
    .filter((marca) =>
      busquedaModelo.trim()
        ? marca.nombre
            .toLowerCase()
            .includes(busquedaModelo.trim().toLowerCase()) ||
          marca.modelos.length > 0
        : true,
    );

  const crearLinkModelo = (marca, modelo = "") => {
    const mensaje = modelo
      ? `Hola, me interesa información sobre reparación, renta o venta del equipo ${marca} modelo ${modelo}.`
      : `Hola, me interesa información sobre los servicios de reparación, renta y venta de equipos ${marca}.`;
    return `https://wa.me/5215666280567?text=${encodeURIComponent(mensaje)}`;
  };

  return (
    <main>
      {/* NAVBAR */}

      <header className="navbar">
        <a href="#inicio" className="brand">
          <div className="brand-icon">
            <Activity size={30} />
          </div>

          <div className="brand-text">
            <strong>ENDOSCOPY</strong>
            <span>DE MÉXICO</span>
          </div>
        </a>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#inicio" onClick={() => setMenuOpen(false)}>
            Inicio
          </a>
          <a href="#nosotros" onClick={() => setMenuOpen(false)}>
            Nosotros
          </a>
          <a href="#servicios" onClick={() => setMenuOpen(false)}>
            Servicios
          </a>
          <a href="#marcas" onClick={() => setMenuOpen(false)}>
            Marcas
          </a>
          <a href="#equipos" onClick={() => setMenuOpen(false)}>
            Equipos
          </a>
          <a href="#contacto" onClick={() => setMenuOpen(false)}>
            Contacto
          </a>

          {!isInstalled && (
            <button
              type="button"
              className="install-button"
              onClick={() => {
                setMenuOpen(false);
                handleInstall();
              }}
            >
              <Download size={18} />
              Instalar aplicación
            </button>
          )}
        </nav>

        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          className="nav-button"
        >
          <FaWhatsapp size={23} />
          Solicitar cotización
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* HERO */}

      <section className="hero" id="inicio">
        <div className="hero-background"></div>

        <div className="hero-content">
          <div className="hero-label">
            <span></span>
            TECNOLOGÍA MÉDICA ESPECIALIZADA
          </div>

          <h1>
            Innovación y precisión
            <br />
            para el futuro de la
            <span> endoscopia.</span>
          </h1>

          <p>
            En ENDOSCOPY DE MÉXICO contamos con soluciones integrales en
            tecnología médica especializada. Ofrecemos servicios de REPARACIÓN,
            RENTA Y VENTA de equipos de endoscopia y similares, brindando
            atención a clínicas, hospitales y profesionales de la salud.
          </p>

          <div className="hero-buttons">
            <a href="#servicios" className="btn-primary btn-services">
              <span>Conoce nuestros servicios</span>
              <span className="btn-icon">
                <ArrowRight size={20} />
              </span>
            </a>

            <a href="#equipos" className="btn-outline">
              Explorar equipos
            </a>
          </div>

          <div className="hero-features">
            <div>
              <ShieldCheck size={21} />
              <span>Soluciones especializadas</span>
            </div>

            <div>
              <Settings size={21} />
              <span>Soporte técnico</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-glow"></div>

          <img
            src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1100&q=85"
            alt="Tecnología médica y equipamiento especializado"
          />

          <div className="floating-card">
            <div className="floating-icon">
              <Microscope size={25} />
            </div>

            <div>
              <strong>Tecnología médica</strong>
              <span>Equipamiento especializado</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>01</span>
          <div></div>
          <span>ENDOSCOPY DE MÉXICO</span>
        </div>
      </section>

      {/* INTRODUCCIÓN */}

      <section className="intro-section" id="nosotros">
        <div className="intro-tag">QUIÉNES SOMOS</div>

        <h2>
          Tecnología especializada.
          <br />
          <span>Soluciones que hacen la diferencia.</span>
        </h2>

        <p>
          En ENDOSCOPY DE MÉXICO ofrecemos soluciones integrales en tecnología
          para endoscopia, enfocándonos en la comercialización, renta y
          reparación de equipos médicos.
        </p>
      </section>

      {/* SERVICIOS */}

      <section className="services-section" id="servicios">
        <div className="section-heading">
          <div>
            <span className="section-label">LO QUE HACEMOS</span>
            <h2>Nuestras soluciones</h2>
          </div>

          <p>
            Soluciones especializadas para las necesidades de profesionales e
            instituciones de salud.
          </p>
        </div>

        <div className="services-grid">
          {servicios.map((servicio) => (
            <article className="service-card" key={servicio.numero}>
              <span className="service-number">{servicio.numero}</span>

              <div className="service-icon">{servicio.icon}</div>

              <h3>{servicio.titulo}</h3>

              <p>{servicio.descripcion}</p>

              <a href="#contacto">
                Conocer más <ChevronRight size={18} />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* MARCAS */}

      <section className="brands-section" id="marcas">
        <div className="brands-heading">
          <span className="section-label">TECNOLOGÍA DE PRESTIGIO</span>

          <h2>
            Marcas que respaldan
            <span> nuestra tecnología.</span>
          </h2>

          <p>
            Trabajamos con equipos de fabricantes reconocidos en tecnología
            médica y sistemas de endoscopia.
          </p>
        </div>

        <div className="brands-grid">
          <div className="brand-card">
            <img src="/img/marcas/olympus.png" alt="Olympus" />
          </div>

          <div className="brand-card">
            <img src="/img/marcas/fujinon.png" alt="Fujinon" />
          </div>

          <div className="brand-card">
            <img src="/img/marcas/pentax.png" alt="Pentax Medical" />
          </div>
        </div>
      </section>

      {/* EQUIPOS Y MODELOS */}

      <section className="equipment-section equipment-directory" id="equipos">
        <div className="equipment-heading">
          <span className="section-label">SERVICIO TÉCNICO MULTIMARCA</span>
          <h2>
            Equipos y modelos
            <span> que atendemos.</span>
          </h2>
          <p>
            Trabajamos con equipos de endoscopia de Pentax Medical, Olympus y
            Fujinon. Consulta los modelos de referencia y contáctanos para
            revisar tu equipo.
          </p>

          <label className="model-search">
            <Search size={20} aria-hidden="true" />
            <input
              type="search"
              value={busquedaModelo}
              onChange={(event) => setBusquedaModelo(event.target.value)}
              placeholder="Buscar marca o modelo, por ejemplo GIF-H190..."
              aria-label="Buscar marca o modelo"
            />
            {busquedaModelo && (
              <button
                type="button"
                onClick={() => setBusquedaModelo("")}
                aria-label="Limpiar búsqueda"
              >
                Limpiar
              </button>
            )}
          </label>
        </div>

        <div className="equipment-brands-grid">
          {marcasFiltradas.map((marca) => (
            <article
              className={`equipment-brand-card ${marca.color}`}
              key={marca.nombre}
            >
              <div className="equipment-brand-top">
                <div className="equipment-brand-logo">
                  <img src={marca.logo} alt={`Logotipo ${marca.nombre}`} />
                </div>
                <span className="equipment-count">
                  {marca.modelos.length}{" "}
                  {marca.modelos.length === 1 ? "modelo" : "modelos"}
                </span>
              </div>

              <p className="equipment-brand-description">{marca.descripcion}</p>

              <div className="model-list">
                {marca.modelos.length > 0 ? (
                  marca.modelos.map((modelo) => (
                    <a
                      className="model-chip"
                      href={crearLinkModelo(marca.nombre, modelo)}
                      target="_blank"
                      rel="noreferrer"
                      key={modelo}
                      title={`Consultar ${marca.nombre} ${modelo} por WhatsApp`}
                    >
                      {modelo}
                    </a>
                  ))
                ) : (
                  <p className="no-models">
                    No encontramos coincidencias dentro de esta marca.
                  </p>
                )}
              </div>

              <div className="equipment-brand-footer">
                <span>
                  <Wrench size={16} />
                  Reparación especializada
                </span>
                <a
                  href={crearLinkModelo(marca.nombre)}
                  target="_blank"
                  rel="noreferrer"
                  className="brand-quote-button"
                >
                  Consultar marca <FaWhatsapp size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {marcasFiltradas.length === 0 && (
          <div className="model-empty">
            <Search size={28} />
            <h3>No encontramos ese modelo</h3>
            <p>
              Envíanos la marca y el modelo por WhatsApp. Podemos revisar tu
              solicitud aunque no aparezca en este listado.
            </p>
            <a
              href={crearLinkModelo(busquedaModelo || "equipo")}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Consultar por WhatsApp <FaWhatsapp size={20} />
            </a>
          </div>
        )}

        <div className="equipment-note">
          <ShieldCheck size={22} />
          <p>
            <strong>¿No encuentras tu modelo?</strong> Contáctanos. El listado
            muestra modelos de referencia; también puedes consultarnos por otros
            equipos de estas marcas.
          </p>
        </div>
      </section>

      {/* CONTACTO */}

      <section className="contact-section" id="contacto">
        <div>
          <span className="section-label">ESTAMOS PARA AYUDARTE</span>

          <h2>
            ¿Buscas una solución
            <span> en endoscopia?</span>
          </h2>

          <p>
            Nuestro equipo está listo para atender tus consultas sobre venta,
            renta y reparación de equipos.
          </p>
        </div>

        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          className="contact-button"
        >
          <FaWhatsapp size={25} />
          Contactar por WhatsApp
          <ArrowRight size={19} />
        </a>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <div className="footer-brand">
          <Activity size={28} />
          <strong>ENDOSCOPY DE MÉXICO</strong>
        </div>

        <p>Reparación | Renta | Venta de equipos de endoscopia y similares.</p>

        <span>
          © {new Date().getFullYear()} ENDOSCOPY DE MÉXICO. Todos los derechos
          reservados.
        </span>
      </footer>

      {/* WHATSAPP FLOTANTE */}

      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
        aria-label="Contactar por WhatsApp"
      >
        <FaWhatsapp size={34} />
      </a>
    </main>
  );
}

export default App;
