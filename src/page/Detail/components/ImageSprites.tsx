import { Card, Grid, Typography } from "@mui/material";
import { useState } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ImageSprites({ detail }: { detail: any }) {
  const [spritesList] = useState([
    "back_default",
    "back_female",
    "back_shiny",
    "back_shiny_female",
    "front_default",
    "front_female",
    "front_shiny",
    "front_shiny_female",
  ]);

  return (
    <Card className="flex flex-col items-center md:w-2/4" elevation={0}>
      <Card className="flex justify-center mb-6">
        <img
          src={detail.sprites.other["official-artwork"].front_default}
          alt="Official Card"
          width={300}
        />
      </Card>

      <Card className="p-5">
        <Typography
          variant="h4"
          marginBottom={2}
          // className="mb-[20px]" tidak bisa berubah kak
        >
          Sprites :
        </Typography>

        <Grid container spacing={2} className="flex justify-center">
          {spritesList.map((sprite) => (
            <Grid size={7} spacing={1} key={sprite}>
              <Card className="flex justify-center">
                {(() => {
                  if (!(detail.sprites[sprite] == null))
                    return (
                      <img
                        src={detail.sprites[sprite]}
                        alt={sprite}
                        width={200}
                      />
                    );
                })()}
              </Card>
            </Grid>
          ))}
        </Grid>
      </Card>
    </Card>
  );
}

export default ImageSprites;
