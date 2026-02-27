import { Card, Container, Grid, Typography } from '@mui/material'
import { useState } from 'react'

function ImageSprites({detail}) {
    const [ spritesList, setSpriteList] = useState([
      'back_default',
      'back_female',
      'back_shiny',
      'back_shiny_female',
      'front_default',
      'front_female',
      'front_shiny',
      'front_shiny_female'
    ]);

  return (
    <Container>
        <Card style={{display: 'flex', justifyContent: 'center', marginBottom: '20px'}}>
          <img src={detail.sprites.other['official-artwork'].front_default} alt="Official Card" width={300}/>  
        </Card>  

        <Card style={{padding: '5%'}}>
          <Typography variant='h4' marginBottom={2}> Sprites :</Typography>

          <Grid container spacing={2} display={'flex'} justifyContent={'center'} > 
              {spritesList.map((sprite) => (
              <Grid size={{ xs: 7, md: 6, xl: 5 }} spacing={1} key={sprite}> 
                  <Card style={{display: 'flex', justifyContent: 'center'}}>
                    <img src={detail.sprites[sprite]} alt={sprite} />
                  </Card>
              </Grid>
              ))} 
          </Grid>
        </Card>
    </Container>
  )
}

export default ImageSprites
