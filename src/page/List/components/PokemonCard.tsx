import { Card } from "@mui/material";
import { useNavigate } from "react-router-dom";

function PokemonCard({ nama, image }: { nama: string; image: string }) {
  const navigate = useNavigate();

  return (
    <>
      <Card variant="elevation">
        <Card variant="outlined" className="flex justify-center">
          <img src={image} alt="Pokemon Artwork" width={200} />
        </Card>

        <Card
          onClick={() => navigate(`/PokemonDetail/${nama}`)}
          sx={{
            textAlign: "center",
            color: "black",
            cursor: "pointer",
            border: "solid 1px black",
            margin: "15px 25px",
            fontSize: "medium",
            padding: "5px",
            borderRadius: "10px",
            transition: "ease-in-out .2s",

            "&:hover": {
              color: "white",
              backgroundColor: "black",
            },
          }}
        >
          {nama}
        </Card>
      </Card>
    </>
  );
}

export default PokemonCard;
