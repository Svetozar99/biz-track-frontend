import { useEffect, useState } from "react";
export const useDarkMode = () => {
  const [dark, setDark] = useState(!!localStorage.getItem("dark"));
  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    localStorage.setItem("dark", dark ? "1" : "");
  }, [dark]);
  return { dark, setDark };
};
