import { useNavigate } from "react-router-dom";
import heroImg from "../assets/hero.png";

export function Hero() {
  const navigate = useNavigate();

  return (
    <section
      style={{
        ...styles.hero,
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.55),
          rgba(0,0,0,0.55)
        ), url(${heroImg})`,
      }}
    >
      <h1 style={styles.title}>Perfect Fit. Timeless Style.</h1>
      <p style={styles.subtitle}>Custom tailoring for Men & Women</p>

      <div style={styles.btnGroup}>
        <button style={styles.primaryBtn} onClick={() => navigate("/booking")}>
          Book Appointment
        </button>

        <button
          style={styles.secondaryBtn}
          onClick={() => navigate("/services")}
        >
          View Services
        </button>
      </div>
    </section>
  );
}
const styles = {
  hero: {
    height: "80vh",
    width: "100%",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "0 20px",
    color: "#fff",
  },

  title: {
    fontSize: "48px",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "18px",
    maxWidth: "600px",
  },

  btnGroup: {
    marginTop: "30px",
    display: "flex",
    gap: "15px",
  },

  primaryBtn: {
    padding: "12px 28px",
    fontSize: "16px",
    background: "#fff",
    color: "#111",
    border: "none",
    cursor: "pointer",
    borderRadius: "4px",
    fontWeight: "bold",
  },

  secondaryBtn: {
    padding: "12px 28px",
    fontSize: "16px",
    background: "transparent",
    color: "#fff",
    border: "2px solid #fff",
    cursor: "pointer",
    borderRadius: "4px",
  },
};
