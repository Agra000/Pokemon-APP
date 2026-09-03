import { Card, Grid, Typography } from "@mui/material";

interface PokemonMove {
  move: {
    name: string;
  };
  id?: number;
}

interface PokemonDetail {
  id: number;
  height: number;
  weight: number;
  moves: PokemonMove[];
}

interface PokemonStatsProps {
  detail: PokemonDetail;
}

function PokemonStats({ detail }: PokemonStatsProps) {
  console.log(detail);

  return (
    <Card variant="elevation" className="w-full p-5">
      <Typography variant="h6"> Pokedex ID: {detail.id} </Typography>
      <Typography variant="h6"> Height: {detail.height} </Typography>
      <Typography variant="h6"> Weight: {detail.weight} </Typography>

      <Typography variant="h6" marginBottom={1}>
        {" "}
        Move:{" "}
      </Typography>

      <Grid container spacing={2} className='justify-center'>
        {detail.moves.map((move) => (
          <Grid size={{ xs: 7, md: 6, xl: 4 }} spacing={2} key={move.id}>
            <Card
              // variant="outlined"
              // className="p-4 rounded-[10px] text-center w-[80%] cursor-pointer transition-all duration-200 ease-in-out hover:text-white hover:bg-black"
              // Gabisa berubah juga kak

              className="w-full sm:w-auto"
              
              sx={{
                padding: 2,
                borderRadius: 10,
                textAlign: "center",
                width: "80%",
                cursor: "pointer",
                transition: "ease-in-out .2s",

                "&:hover": {
                  color: "white",
                  backgroundColor: "black",
                },
              }}
            >
              {move.move.name.replace("-", " ")}
            </Card>
          </Grid>
        ))}
      </Grid>
    </Card>
  );
}

export default PokemonStats;
