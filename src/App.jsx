import { useEffect } from "react";
import { useHashRoute } from "./hooks/useHashRoute";
import Story from "./pages/Story/Story";
import Resume from "./pages/Resume/Resume";

const TITLES = { "/": "Nithyaanaandam R · My story", "/resume": "Nithyaanaandam R · Resume" };

export default function App() {
  const route = useHashRoute();
  useEffect(() => { document.title = TITLES[route] ?? TITLES["/"]; }, [route]);
  return route === "/resume" ? <Resume /> : <Story />;
}
