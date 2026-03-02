import "./index.css";
import { Route, Routes } from "react-router-dom";
import PokemonList from "./page/List/PokemonList";
import PokemonDetail from "./page/Detail/PokemonDetail";

function App() {
  return (
    <Routes>
      <Route path="/" element={<PokemonList />} />
      <Route path="/PokemonDetail/:name" element={<PokemonDetail />} />
    </Routes>
  );
}

export default App;
