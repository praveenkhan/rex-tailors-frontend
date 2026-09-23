import { useNavigate } from "react-router-dom";

import menImg from "../assets/mens.jpg";
import womenImg from "../assets/women.jpg";
import readyImg from "../assets/alter.jpg";
import customImg from "../assets/cutomize.png";

export function Categories() {
  const navigate = useNavigate();

  const data = [
    {
      title: "Men",
      desc: "Shirt, Pant, Suit",
      image: menImg,
      path: "/men",
    },
    {
      title: "Women",
      desc: "Blouse, Churidar, Saree",
      image: womenImg,
      path: "/women",
    },
    {
      title: "ReadyMade",
      desc: "Instant fit collections",
      image: readyImg,
      path: "/ReadyMade",
    },
    {
      title: "Customize Stitching",
      desc: "Your design, your fit",
      image: customImg,
      path: "/Customize",
    },
  ];

  return (
    <section style={styles.section}>
      <h2>Our Categories</h2>

      <div style={styles.grid}>
        {data.map((item, index) => (
          <div key={index} style={styles.card}>
            <img src={item.image} alt={item.title} style={styles.image} />
            <h3>{item.title}</h3>
            <p>{item.desc}</p>

            <button style={styles.button} onClick={() => navigate(item.path)}>
              Explore
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
const styles = {
  section: {
    padding: "60px 20px",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "25px",
    marginTop: "40px",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    overflow: "hidden",
    background: "#fff",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  },
  button: {
    margin: "15px 0 20px",
    padding: "10px 22px",
    backgroundColor: "#111",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
