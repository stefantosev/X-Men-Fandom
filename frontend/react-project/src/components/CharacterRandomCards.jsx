import React, {useState, useEffect} from "react";
// import { characters } from "../xmenCharacters";
import "./CharacterRandomCards.css"


export default function CharacterRandomCards (){

    const [randomCharacters, setRandomCharacters] = useState([]);

    useEffect(() =>{
        fetch("http://localhost:8080/api/heroes")
            .then((res) => res.json())
            .then((data) => {
                const shuffled = [...data].sort(() => 0.5 - Math.random());
                setRandomCharacters(shuffled.slice(0,3));
            })
            .catch((err) => console.error("Error fetching characters:", err));
       
    }, []);

    return (
        <div className="character-cards1">
        {randomCharacters.map((char) => (
            <div className="character-card1" key={char.id}>
            <img src={char.image} alt={char.name} className="character-img1" />
            <h3 className="character-name1">{char.name}</h3>
            </div>
        ))}
        </div>
  );

}