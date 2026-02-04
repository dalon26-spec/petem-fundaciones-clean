export default function FundacionesPage() {
  return (
    <main style={styles.page}>
      <section style={styles.container}>
        <h1 style={styles.title}>Fundaciones nominadas</h1>

        <p style={styles.description}>
          Estas fundaciones son postuladas por la comunidad para participar
          mensualmente en nuestro programa <strong>Huellas Solidarias</strong>.
          Muy pronto, los usuarios de la app Petem podrán votar y nominar nuevas
          fundaciones directamente desde la aplicación.
        </p>

        <div style={styles.cards}>
          {/* Fundación 1 */}
          <div style={styles.card}>
            <img
              src="https://placedog.net/800/500?id=11"
              alt="Rescate animal"
              style={styles.image}
            />
            <h3 style={styles.cardTitle}>Fundación Huellas de Esperanza</h3>
            <p style={styles.location}>Bogotá DC</p>
            <p style={styles.text}>
              Organización dedicada al rescate, cuidado y rehabilitación de
              perros y gatos en situación de abandono.
            </p>
          </div>

          {/* Fundación 2 */}
          <div style={styles.card}>
            <img
              src="https://placedog.net/800/500?id=22"
              alt="Refugio de mascotas"
              style={styles.image}
            />
            <h3 style={styles.cardTitle}>Refugio Patitas Felices</h3>
            <p style={styles.location}>Cajicá, Cundinamarca</p>
            <p style={styles.text}>
              Refugio comunitario enfocado en brindar protección, alimentación
              y procesos de adopción responsable.
            </p>
          </div>

          {/* Fundación 3 */}
          <div style={styles.card}>
            <img
              src="https://placedog.net/800/500?id=33"
              alt="Bienestar animal"
              style={styles.image}
            />
            <h3 style={styles.cardTitle}>Red Animal Solidaria</h3>
            <p style={styles.location}>Chía, Cundinamarca</p>
            <p style={styles.text}>
              Iniciativa local que promueve el bienestar animal mediante
              campañas de esterilización y educación comunitaria.
            </p>
          </div>
        </div>

        <footer style={styles.footer}>
          Petem no recibe donaciones del público. Los recursos entregados a las
          fundaciones seleccionadas provienen de aportes realizados por Petem a
          partir de sus propios ingresos, como parte de su compromiso con el
          bienestar animal.
        </footer>
      </section>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    backgroundColor: "#DFF3EF", // turquesa suave
    minHeight: "100vh",
    padding: "60px 20px",
  },
  container: {
    maxWidth: 1100,
    margin: "0 auto",
  },
  title: {
    fontSize: 34,
    color: "#1F4F5B", // azul petróleo
    marginBottom: 12,
  },
  description: {
    color: "#1F4F5B",
    maxWidth: 720,
    marginBottom: 40,
    lineHeight: 1.6,
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 24,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  },
  image: {
    width: "100%",
    height: 180,
    objectFit: "cover",
    display: "block",
  },
  cardTitle: {
    fontSize: 18,
    color: "#1F4F5B",
    margin: "16px 16px 4px",
  },
  location: {
    fontSize: 14,
    color: "#355F6B",
    margin: "0 16px 8px",
    fontWeight: 500,
  },
  text: {
    fontSize: 14,
    color: "#3E3E3E",
    margin: "0 16px 20px",
    lineHeight: 1.5,
  },
  footer: {
    marginTop: 50,
    fontSize: 13,
    color: "#3E3E3E",
    maxWidth: 820,
  },
};