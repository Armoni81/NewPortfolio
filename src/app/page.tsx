
import Bio from "./Bio/page";
import Portfolio from "./projects/page";

export default function Home() {
  return (
    <main>
    <section className="flex flex-col justify-start items-center pt-32">
    <Bio />
     
    </section>
  
  
  



      <section className="min-h-screen flex items-center justify-center">
        <Bio></Bio>
      </section>
      <section className="min-h-screen bg-gray-300 flex items-center justify-center">
        <Portfolio></Portfolio>
      </section>
    </main>
  );
}
