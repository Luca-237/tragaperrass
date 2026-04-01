import { useState, useEffect } from 'react';
import Reel from './Reel';
import './SlotMachine.css';


const elementos = ["🍒", "🍋", "⭐"];

export default function SlotMachine() {
  
  const [reels, setReels] = useState(["🍒", "🍋", "⭐", "🍋", "🍒"]);
  const [resultado, setResultado] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const handleGirar = () => {
    setIsSpinning(true);
    setResultado(null);

    setTimeout(() => {
      const Reel = Array.from({ length: 5 }, () => {
        const randomIndex = Math.floor(Math.random() * elementos.length);
        return elementos[randomIndex];
      });

      setReels(Reel);

      
      const todosIguales = Reel.every(elementos => elementos === Reel[0]);
      
     if (Reel[0] === Reel[1] && Reel[1] === Reel[2] && Reel[2] === Reel[3] && Reel[3] === Reel[4]) {
        setResultado("GANASTE");
    } else {
        setResultado("PERDISTE");
    }
      setIsSpinning(false);
    }, 1000);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space" && !isSpinning) {
        e.preventDefault();
        handleGirar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSpinning]);

  return (
    <div className="slot-machine-container">
      <h1>Tragamonedas</h1>
      
      <div className="reels-board">
        {reels.map((elemento, index) => (
          <Reel key={index} symbol={elemento} isSpinning={isSpinning} />
        ))}
      </div>

      <button 
        className="spin-button" 
        onClick={handleGirar} 
        disabled={isSpinning}
      >
        Girar
      </button>

      {resultado && <h2 className={`resultado ${resultado.includes('GANASTE') ? 'win' : ''}`}>{resultado}</h2>}
    </div>
  );
}