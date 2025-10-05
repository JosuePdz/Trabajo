import ServiceCard from "../components/ServiceCard";

export default function Services() {
  const services = [
    {
      id: 1,
      name: "Consulta general",
      description: "Revisión completa de tu mascota.",
    },
    {
      id: 2,
      name: "Vacunación",
      description: "Protege a tus mascotas con nuestras vacunas.",
    },
    {
      id: 3,
      name: "Baño y peluquería",
      description: "Cuidado estético y limpieza para tus mascotas.",
    },
  ];

  return (
    <section>
      <h2>Servicios</h2>
      <div className="services">
        {services.map((service) => (
          <ServiceCard key={service.id} {...service} />
        ))}
      </div>
    </section>
  );
}
