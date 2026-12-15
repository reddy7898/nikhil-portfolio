import { useEffect, useState } from "react";

/**
 * Types each word, pauses, deletes it, then moves to the next one.
 */
export default function useTypewriter(words, { typeMs = 80, deleteMs = 40, pauseMs = 1500 } = {}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex % words.length];
    let delay = deleting ? deleteMs : typeMs;

    if (!deleting && text === word) delay = pauseMs;

    const id = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(id);
  }, [text, deleting, wordIndex, words, typeMs, deleteMs, pauseMs]);

  return text;
}
