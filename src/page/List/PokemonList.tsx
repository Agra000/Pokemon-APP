import { CircularProgress, Container, Grid, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import PokemonCard from "./components/PokemonCard";
import Title from "../../components/Title";
import axios from "axios";
import Tombol from "../../components/Tombol";

interface DataInterface {
  id: number;
  name: string;
  image: string;
}

function PokemonList() {
  const [MAX_POKEMON, setMaxPoke] = useState(0);
  const [pokemon, setPokemon] = useState<DataInterface[]>([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(() => {
    const saved = localStorage.getItem("lastPage");
    return saved ? parseInt(saved) : 0;
  });
  const limit = 20 + page;

  const fetch = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://pokeapi.co/api/v2/pokemon?/limit=${limit}&offset=${page}`,
      );
      setMaxPoke(res.data.count);
      const detailedResponse = res.data.results.map((p: { url: string; }) => axios.get(p.url));
      const withImage = await Promise.all(detailedResponse);
      const completeData: DataInterface[] = withImage.map((res) => ({
        name: res.data.name,
        image: res.data.sprites.other["official-artwork"].front_default,
        id: res.data.id,
      }));

      setPokemon(completeData);
    } catch (e) {
      console.error("Terjadi kesalahan : ", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    localStorage.setItem("lastPage", page.toString());
    fetch();
  }, [page]);

  const prev = () => {
    if (!(page < 20)) setPage(page - 20);
  };

  const next = () => {
    if (!(page + 20 == MAX_POKEMON)) setPage(page + 20);
  };

  if (loading) return <CircularProgress />;

  // console.log(MAX_POKEMON);

  return (
    <Container style={{ display: "flex", flexDirection: "column" }}>
      <Title titleName="List Pokemon" />

      <Grid container spacing={5} className="py-9 justify-center">
        {pokemon.map((poke) => (
          <Grid size={{ xs: 7, md: 4, xl: 3 }} spacing={3} key={poke.id}>
            <PokemonCard nama={poke.name} image={poke.image} />
          </Grid>
        ))}
      </Grid>

      <Container className="flex justify-around mb-[30px] items-center">
        <Tombol title={"Prev"} click={() => prev()} dis={limit == 20} />
        <Typography className="text-sm sm:text-base md:text-lg">
          {limit} of {MAX_POKEMON} pokemon
        </Typography>
        <Tombol
          title={"Next"}
          click={() => next()}
          dis={limit == MAX_POKEMON}
        />
      </Container>
    </Container>
  );
}

export default PokemonList;
