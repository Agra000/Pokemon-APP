import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Title from "../../components/Title";
import { Container } from "@mui/material";
import ImageSprites from "./components/ImageSprites";
import PokemonStats from "./components/PokemonStats";
import Tombol from "../../components/Tombol";

function PokemonDetail() {
  const navi = useNavigate();
  const { name } = useParams();
  const [detail, setDetail] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get(
          `https://pokeapi.co/api/v2/pokemon/${name}`,
        );
        setDetail(res.data);
        setLoading(false);
      } catch (e) {
        console.error("di Details : ", e);
        setLoading(false);
      }
    };
    fetch();
  }, [name]);

  if (loading) return <p>Loading.....</p>;

  // console.log(detail);

  return (
    <Container className="flex flex-col">
      <Title titleName={name} />

      <Tombol title={"Back"} click={() => navi(`/`)} dis={null} />

      <Container className="flex flex-col md:flex-row pt-[30px] mb-[30px] gap-4">
        <ImageSprites detail={detail} />
        <PokemonStats detail={detail} />
      </Container>
    </Container>
  );
}

export default PokemonDetail;
