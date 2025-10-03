
import { useEffect, useState } from "react";
// import { characters } from "../xmenCharacters";
import CharacterCard from "../components/CharacterCard";


export default function Characters() {

  //Ova za da cuvame state za characters
  const [characters, setCharacters] = useState([]);
  
  const [currentPage, setCurrentPage] = useState(1);
  const charactersPerPage = 5;

  //Endpoint za pristap do API do backend
  useEffect(()=>{
    fetch("http://localhost:8080/api/heroes")
      .then((res) => res.json())
      .then((data) => setCharacters(data))
      .catch((err) => console.error("Error fetching data:",err));
  }, []);

  // Pagination logic
  const indexOfLast = currentPage * charactersPerPage;
  const indexOfFirst = indexOfLast - charactersPerPage;
  const currentCharacters = characters.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(characters.length / charactersPerPage);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  return (

    
    <div className="characters-container">
      <h1 className="text-3xl font-bold mb-6 text-center">X-Men Characters</h1>

     {/* Characters stacked like a table */}
      {currentCharacters.map((char, index) => (
        <CharacterCard key={index} character={char} />
      ))}

  

      {/* Pagination Controls */}
      <div className="characters-pagination">
        <button
          onClick={prevPage}
          disabled={currentPage === 1}
          className="characters-btn"
        >
          ⬅ Previous
        </button>

        <span className="characters-page-info">
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={nextPage}
          disabled={currentPage === totalPages}
          className="characters-btn"
        >
          Next ➡
        </button>
      </div>
    </div>

  );
}
