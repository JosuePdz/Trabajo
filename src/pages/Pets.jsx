import { useEffect, useState } from "react";

export default function Pets() {
  const [pets, setPets] = useState([]);

  useEffect(() => {
    fetch("https://dog.ceo/api/breeds/image/random/6")
      .then((res) => res.json())
      .then((data) => setPets(data.message));
  }, []);

  return (
    <section>
      <h2>Nuestras mascotas 🐕</h2>
      <div className="pet-gallery">
        {pets.map((img, index) => (
          <img key={index} src={img} alt="dog" />
        ))}
      </div>
    </section>
  );
}
