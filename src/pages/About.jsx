import React from "react";

function About() {
  return (
    <div
      style={{
        backgroundImage: "url('/About.png')", // 👈 your image name
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px"
      }}
    >
      {/* GLASS CARD */}
      <div
        style={{
          maxWidth: "900px",
          width: "100%",
          background: "rgba(255, 255, 255, 0.75)",
          backdropFilter: "blur(10px)",
          borderRadius: "20px",
          padding: "40px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
          textAlign: "center"
        }}
      >
        <h2
          style={{
            fontWeight: "bold",
            marginBottom: "20px",
            fontSize: "2.5rem"
          }}
        >
          About Meal Planner
        </h2>

        <p
          style={{
            fontSize: "18px",
            color: "#333",
            lineHeight: "1.8"
          }}
        >
          Meal Planner is a smart and intuitive platform designed to simplify
          your daily food decisions while promoting a healthier lifestyle. It
          allows users to explore a wide range of recipes, select their preferred
          meals, and automatically generate organized grocery lists. By reducing
          the stress of planning meals every day, it helps you save time, reduce
          food waste, and stay consistent with your dietary goals.
        </p>

        <p
          style={{
            fontSize: "18px",
            color: "#333",
            lineHeight: "1.8",
            marginTop: "15px"
          }}
        >
          With a clean interface and seamless experience, Meal Planner empowers
          you to take control of your nutrition without complexity. Whether you
          are trying to eat healthy, manage your budget, or simply stay organized,
          this platform ensures that meal planning becomes an effortless and
          enjoyable part of your routine. Start planning smarter, eating better,
          and living healthier today.
        </p>
      </div>
    </div>
  );
}

export default About;