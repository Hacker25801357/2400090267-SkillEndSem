import React from "react";
import Gallery from "./Gallery";

function App() {
  const images = [
    { src: "/photo-1559028012-481c04fa702d.jpg", alt: "Programming 1" },
    { src: "/img1.jpeg", alt: "Programming 2" },
    { src: "/img2.jpeg", alt: "Programming 3" },
    { src: "/img3.jpeg", alt: "Programming 4" },
  ];

  return (
    <div>
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>
        Programming Projects Gallery
      </h2>

      <Gallery images={images} />
    </div>
  );
}

export default App;
