import { useCallback, useEffect, useState } from "react";
import Heart from "./Heart.jsx";
import { randomWord } from "./words.js";

const MAX_LIVES = 4;
const ALPHABET = "abcdefghijklmnopqrstuvwxyz".split("");

export default function App() {
  const [word, setWord] = useState(() => randomWord());
  const [guessed, setGuessed] = useState([]);

  // Everything else is derived from the word and the guessed letters.
  const wrong = guessed.filter((letter) => !word.includes(letter));
  const lives = MAX_LIVES - wrong.length;
  const won = [...word].every((letter) => guessed.includes(letter));
  const lost = lives <= 0;
  const over = won || lost;

  const guess = useCallback(
    (letter) => {
      setGuessed((current) => {
        const misses = current.filter((l) => !word.includes(l)).length;
        const solved = [...word].every((l) => current.includes(l));
        if (solved || misses >= MAX_LIVES || current.includes(letter)) return current;
        return [...current, letter];
      });
    },
    [word]
  );

  function newGame() {
    setWord((previous) => randomWord(previous));
    setGuessed([]);
  }

  // Physical keyboard support.
  useEffect(() => {
    function onKeyDown(event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const key = event.key.toLowerCase();
      if (ALPHABET.includes(key)) guess(key);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [guess]);

  return (
    <main className="game">
      <h1>Hangman</h1>
      <Heart lives={lives} maxLives={MAX_LIVES} />

      <div className="word" aria-label="Word to guess">
        {[...word].map((letter, i) => {
          const found = guessed.includes(letter);
          return (
            <span key={i} className={lost && !found ? "missed" : ""}>
              {found || lost ? letter : "_"}
            </span>
          );
        })}
      </div>

      <p className="status" aria-live="polite">
        {won && "You won! 🎉"}
        {lost && `Out of lives. The word was "${word}".`}
        {!over && "Guess a letter: click or type."}
      </p>

      <div className="keyboard">
        {ALPHABET.map((letter) => {
          const used = guessed.includes(letter);
          const state = used ? (word.includes(letter) ? "correct" : "wrong") : "";
          return (
            <button
              key={letter}
              className={state}
              disabled={used || over}
              onClick={() => guess(letter)}
            >
              {letter}
            </button>
          );
        })}
      </div>

      <button className="new-game" onClick={(e) => { e.currentTarget.blur(); newGame(); }}>
        {over ? "Play again" : "New word"}
      </button>
    </main>
  );
}
