import { Card, Grid, Typography } from '@mui/material'

function PokemonStats({detail}) {

    console.log(detail);

  return (
    <Card variant='elevation' style={{ width: 'full' , padding: 20}}>
        <Typography variant='h6'> Pokedex ID: {detail.id} </Typography>
        <Typography variant='h6'> Height: {detail.height} </Typography>
        <Typography variant='h6'> Weight: {detail.weight} </Typography>

        <Typography variant='h6' marginBottom={1}> Move: </Typography>

        <Grid container spacing={2}>
            {detail.moves.map((move) => (
                <Grid size={{ xs: 7, md: 6, xl: 4 }} spacing={2} key={move.id}> 
                
                <Card 
                    variant='outlined'
                    
                    sx={{
                        padding: 2, 
                        borderRadius: 10, 
                        textAlign: 'center', 
                        width: '80%',
                        cursor: 'pointer',
                        transition: "ease-in-out .2s",
                        
                        '&:hover': {
                        color: 'white',
                        backgroundColor: 'black'
                        }
                    }}
                >
                    {move.move.name.replace('-', ' ')}
                </Card>
                
                </Grid>
            ))}
        </Grid>
    </Card>
  )
}

export default PokemonStats
