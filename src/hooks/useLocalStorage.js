import { useState, useEffect } from "react";

// key: the name the value is stored under in localStorage
// initialValue: used when nothing is saved yet (null if not provided)
function useLocalStorage(key, initialValue = null) {
  const [state, setState] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored !== null ? stored : initialValue;
  });

  useEffect(() => {
    if (state === null) {
      // Don't save the text "null" into localStorage
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, state);
    }
  }, [key, state]);

  return [state, setState];
}

export { useLocalStorage };
export default useLocalStorage;