import { useState, useEffect } from "react"
import "./Home.css";
import CharacterRandomCards from "../components/CharacterRandomCards";

export default function Home() {
  const images = [
    "https://insidepulse.com/zones/comicsnexus/uploads/2008/05/x-menlegacy_finchposter.jpg",
    "https://insidepulse.com/wp-content/uploads/2022/06/Destiny-of-X-teaser-Marvel-banner-e1638937387218-3.jpg",
    "https://i.redd.it/3r9c8wa5pjd61.jpg"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [welcomeMessage, setWelcomeMessage] = useState("");

  useEffect(() =>{
    fetch("http://localhost:8080/api/home")
      .then((res) => res.text())
      .then((data) => setWelcomeMessage(data))
      .catch((err) => console.error("Error fetching hime message:", err));
  },[]);


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); //na sekoi 4s da ima autoslide

    return () => clearInterval(interval);
  }, [images.length]);() => clearInterval(interval);


     return (
    <>
      <div className="banner-container">
        <img
          src={images[currentIndex]}
          alt={`Banner ${currentIndex + 1}`}
          className="banner-image"
        />

        <div className="dots">
          {images.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </div>


       <main className="absolute top-1/4 left-1/2 transform -translate-x-1/2 text-center px-4">
      
        <h1 className="text-4xl md:text-6xl font-black leading-tight text-white drop-shadow-[2px_2px_6px_rgba(0,0,0,0.9)]">{welcomeMessage}</h1> 
          
         <hr className="hero-sep" />
      
        <h1 className="text-4xl md:text-6xl font-black leading-tight text-white drop-shadow-[2px_2px_6px_rgba(0,0,0,0.9)]">
          Find your favorite{" "}
          <span className="text-yellow-400 drop-shadow-[2px_2px_8px_rgba(0,0,0,1)]">
            X-Men
          </span>{" "}
          You'll enjoy Without the Hassle
        </h1>
      </main>

    <div className="button-container">
        <a
          href="https://www.marvel.com/teams-and-groups/x-men"
          target="_blank"
          rel="noopener noreferrer"
          className="read-more-btn"
        >
          <span >Read More</span>
          
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </a>
      </div>

          
      <div className="mt-10">
         <CharacterRandomCards />
        </div>
     
    </>
  );
}