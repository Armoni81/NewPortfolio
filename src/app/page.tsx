import Contact from "./contact/page";
import Portfolio from "./projects/page";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-500">
      <section className="min-h-screen bg-gray-100 flex items-center justify-center">
      <h1 className="text-4xl font-bold mb-4"style={{backgroundColor:'white'}}>Hi, I’m Armoni </h1>
      <p className="text-lg text-gray-700">Welcome to my portfolio</p>
      </section>
      <section className="min-h-screen flex items-center justify-center">
        <Contact></Contact>
      </section>
      <section className="min-h-screen bg-gray-300 flex items-center justify-center">
        <Portfolio></Portfolio>
      </section>
    </main>
  );
}
