import "./App.css";
import Header from "./components/Header";
import { languages } from "./langugages";
import { useState } from "react";
import { clsx } from "clsx";

function App() {
  const [currentWord, setCurrentWord] = useState("react");

  const [guessedLetters, setGuessedLetters] = useState([]);

  console.log(guessedLetters);

  const alphabet = "abcdefghijklmnopqrstuvwxyz";

  function handleGuessedLetter(letter) {
    setGuessedLetters((prevLetters) =>
      prevLetters.includes(letter) ? prevLetters : [...prevLetters, letter]
    );
  }

  const languageElements = languages.map((language) => {
    const styles = {
      backgroundColor: language.backgroundColor,
      color: language.color,
    };

    return (
      <span className="chip" style={styles}>
        {language.name}
      </span>
    );
  });

  const letterElements = currentWord.split("").map((letter, index) => {
    return (
      <span key={index}>
        {guessedLetters.includes(letter) ? letter.toUpperCase() : ""}
      </span>
    );
  });

  const keyboardElement = alphabet.split("").map((letter) => {
    const isGuessed = guessedLetters.includes(letter);
    const isCorrect = isGuessed && currentWord.includes(letter);
    const isWrong = isGuessed && !currentWord.includes(letter);
    const className = clsx({
      correct: isCorrect,
      incorrect: isWrong,
    });
    return (
      <button
        key={letter}
        onClick={() => handleGuessedLetter(letter)}
        className={className}
      >
        {letter.toUpperCase()}
      </button>
    );
  });

  return (
    <main className="game-section">
      <Header />
      <section className="status-section">
        <p>You win!</p>
        <p>Well done! 🎉</p>
      </section>
      <section className="language-chips">{languageElements}</section>
      <section className="word">{letterElements}</section>
      <section className="keyboard">{keyboardElement}</section>
      <section className="new-game-btn">New Game</section>
    </main>
  );
}

export default App;
