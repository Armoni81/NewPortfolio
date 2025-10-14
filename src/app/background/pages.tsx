import Particles from "react-tsparticles";

export default function Background() {
  return (
    <Particles
      options={{
        background: { color: "#0d47a1" },
        particles: {
          number: { value: 80 },
          size: { value: 3 },
          move: { speed: 2 },
          links: { enable: true, color: "#ffffff" }
        },
      }}
      className="absolute inset-0 -z-10"
    />
  );
}
