import React, { useState } from "react";

export default function App() {
  const [activeTab, setActiveTab] = useState("precios");

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.logo}>🐾 Pawdrinos</div>
        <div style={styles.tag}>Yoga y mindfulness con perros y gatos</div>
      </header>

      {/* Pestañas */}
      <nav style={styles.tabs}>
        <button
          style={activeTab === "beneficios" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("beneficios")}
        >
          Beneficios
        </button>
        <button
          style={activeTab === "precios" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("precios")}
        >
          Terapias y Precios
        </button>
        <button
          style={activeTab === "cupos" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("cupos")}
        >
          Cupos
        </button>
        <button
          style={activeTab === "reservar" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("reservar")}
        >
          Reservar
        </button>
      </nav>

      {/* Contenido */}
      <main style={styles.main}>
        {activeTab === "beneficios" && (
          <section style={styles.card}>
            <h2 style={styles.sectionTitle}>Beneficios</h2>
            <ul style={styles.list}>
              <li>Reduce el estrés y la ansiedad de forma natural.</li>
              <li>Mejora la concentración y el estado de ánimo.</li>
              <li>Fomenta la socialización y el sentido de comunidad.</li>
              <li>Ofrece acompañamiento emocional con mascotas entrenadas.</li>
            </ul>
          </section>
        )}

        {activeTab === "precios" && (
          <section>
            <h2 style={styles.sectionTitle}>Terapias y precios</h2>
            <div style={styles.grid}>
              <div style={styles.card}>
                <img
                  src="https://i.blogs.es/056b28/istock-1158955271/1366_2000.jpeg"
                  alt="Terapia individual"
                  style={styles.image}
                />
                <p style={styles.cardTitle}>🐾 Terapia individual</p>
                <p>
                  Una sesión personalizada de yoga y mindfulness acompañado de
                  un perro entrenado.
                </p>
                <p style={styles.priceStrong}>$120.000</p>
              </div>
              <div style={styles.card}>
                <img
                  src="https://estaticos-cdn.prensaiberica.es/clip/2c266fe4-8f48-4a10-a2cb-97ce774185e9_16-9-aspect-ratio_default_0.jpg"
                  alt="Terapia en pareja"
                  style={styles.image}
                />
                <p style={styles.cardTitle}>🐾 Terapia en pareja</p>
                <p>
                  Una experiencia compartida con tu mascota y otra persona,
                  ideal para reforzar vínculos.
                </p>
                <p style={styles.priceStrong}>$100.000</p>
              </div>
              <div style={styles.card}>
                <img
                  src="https://www.shutterstock.com/image-photo/sporty-young-woman-australian-shepherd-260nw-2467634369.jpg"
                  alt="Terapia grupal"
                  style={styles.image}
                />
                <p style={styles.cardTitle}>🐾 Terapia grupal</p>
                <p>
                  Sesión colectiva de relajación y mindfulness con mascotas,
                  máximo 10 cupos.
                </p>
                <p style={styles.priceStrong}>$85.000</p>
              </div>
            </div>
          </section>
        )}

        {activeTab === "cupos" && (
          <section style={styles.card}>
            <h2 style={styles.sectionTitle}>Cupos disponibles</h2>
            <p style={styles.cardText}>
              Cada sesión tiene un máximo de <strong>10 cupos</strong>.  
              ¡Asegura tu lugar reservando con anticipación! 🧘🐕
            </p>
          </section>
        )}

        {activeTab === "reservar" && (
          <section style={styles.card}>
            <h2 style={styles.sectionTitle}>Reserva tu sesión</h2>
            <form style={styles.form}>
              <label style={styles.label}>Nombre completo:</label>
              <input type="text" style={styles.input} placeholder="Escribe tu nombre" />

              <label style={styles.label}>Correo electrónico:</label>
              <input type="email" style={styles.input} placeholder="ejemplo@email.com" />

              <label style={styles.label}>Fecha:</label>
              <input type="date" style={styles.input} />

              <label style={styles.label}>Hora:</label>
              <input type="time" style={styles.input} />

              <button type="submit" style={styles.submitBtn}>
                Reservar ahora
              </button>
            </form>
          </section>
        )}
      </main>

      <footer style={styles.footer}>
        <small>📞 Número de contacto: 3014412987</small>
        <br />
        <small>© Pawdrinos — Bienestar con peludos</small>
      </footer>
    </div>
  );
}

/* Estilos */
const mainOrange = "#ff7a18";
const lightOrangeBG = "#fff4e6";

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
    backgroundColor: lightOrangeBG,
    color: "#222",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    padding: "18px 24px",
    borderBottom: `1px solid rgba(0,0,0,0.06)`,
    textAlign: "center",
  },
  logo: {
    fontSize: "1.6rem",
    fontWeight: "700",
    color: mainOrange,
  },
  tag: {
    fontSize: "1rem",
    color: "#444",
    marginTop: 4,
  },
  tabs: {
    display: "flex",
    gap: "8px",
    padding: "14px 24px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  tab: {
    padding: "8px 14px",
    borderRadius: 8,
    backgroundColor: "white",
    border: "1px solid rgba(0,0,0,0.08)",
    cursor: "pointer",
  },
  activeTab: {
    padding: "8px 14px",
    borderRadius: 8,
    backgroundColor: mainOrange,
    color: "white",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
  },
  main: {
    padding: "20px",
    flex: 1,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "16px",
    marginTop: "12px",
  },
  card: {
    backgroundColor: "white",
    padding: "18px",
    borderRadius: 12,
    boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
    textAlign: "center",
  },
  cardTitle: {
    margin: "8px 0 4px",
    fontSize: "1.05rem",
    color: "#222",
    fontWeight: "600",
  },
  cardText: {
    color: "#444",
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: "1.3rem",
    marginBottom: 10,
    color: mainOrange,
  },
  list: {
    paddingLeft: 18,
    color: "#333",
    textAlign: "left",
  },
  priceStrong: {
    color: mainOrange,
    fontWeight: 700,
    fontSize: "1.1rem",
  },
  image: {
    width: "100%",
    borderRadius: 10,
    marginBottom: 10,
  },
  footer: {
    padding: 14,
    textAlign: "center",
    borderTop: "1px solid rgba(0,0,0,0.06)",
    backgroundColor: "transparent",
    marginTop: "10px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginTop: "10px",
  },
  label: {
    textAlign: "left",
    fontWeight: "600",
    color: "#444",
  },
  input: {
    padding: "10px",
    borderRadius: 8,
    border: "1px solid #ccc",
  },
  submitBtn: {
    marginTop: "10px",
    padding: "12px",
    borderRadius: 8,
    border: "none",
    backgroundColor: mainOrange,
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
  },
};



