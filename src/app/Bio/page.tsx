"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import pablo from "../../../public/pictures/pablo.jpeg";

export default function Home() {
  const [showBio, setShowBio] = useState(false);
  const [ screenDisplay, setScreenDisplay] = useState<boolean|string>(false)

  useEffect(() => {
    // Show Bio after 2 seconds
    const timer = setTimeout(() => {
      setShowBio(true);
      setScreenDisplay(false)
    }, 3200);
    const displayScreenMode = setTimeout(() => {
      const lightOrDark = window.matchMedia("(prefers-color-scheme: dark)")
      setScreenDisplay(lightOrDark.matches ? "Dark" : "Light")

    }, 800)
      
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="p-4">
      {/* Top greeting */}
      <section className={ showBio ? "flex flex-col items-center pb-16" :"flex flex-col items-center pt-70 pb-16" }>
        <h1 className="text-4xl font-bold mb-4 text-center">Hi, I’m Armoni.</h1>
        <p className="text-lg text-gray-700 text-center">Welcome to my portfolio</p>
        {screenDisplay ? 
          <h2 className="text-1l font-bold fade-in"> Screen mode deteted <span className="dark:border dark:border-white px-1 rounded-sm">{screenDisplay}</span></h2> : <div></div>

        }
      </section>

      <section
        className={`flex flex-col md:flex-row gap-6 items-start mb-16 transition-opacity duration-700 ${
          showBio ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Image */}
        <div className="flex-shrink-0 mx-auto md:mx-0">
          <Image
            src={pablo}
            alt="pablo"
            width={300}
            height={300}
            className="rounded-lg shadow-md object-cover"
          />
        </div>

        {/* Text box */}
        <div className="bg-white p-6 rounded-lg shadow-md flex-1">
          <p className="text-gray-700 text-lg">
            Hey! I’m <span className="font-bold text-xl">Armoni Tigner</span>. I love building things—whether it’s a web app, a backyard BBQ, or coaching a youth baseball team. Coding is a big part of my life, but so is staying active with CrossFit, hiking new trails, capturing moments through photography, traveling, and smoking some amazing BBQ. When I’m in “work mode,” I enjoy creating apps that are clean, interactive, and fun to use. Outside of that, you’ll probably find me experimenting in the kitchen, collecting sneakers, or gaming. I like to approach both life and code with curiosity and creativity, always looking for the next challenge or adventure.
          </p>
        </div>
      </section>
    </main>
  );
}
