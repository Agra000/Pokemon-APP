import { CircularProgress, Container, Grid } from '@mui/material';
import { useEffect, useState } from 'react'
import PokemonCard from '../components/PokemonCard';
import Title from '../components/Title';
import axios from 'axios';

function PokemonList() {
const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const fetch = async () => {
        try{
          const res = await axios.get('https://pokeapi.co/api/v2/pokemon?/limit=20');
          
          const detailedResponse = res.data.results.map((p) => axios.get(p.url));
          const withImage = await Promise.all(detailedResponse); 

          const completeData = withImage.map((res) => ({
            name: res.data.name,
            image: res.data.sprites.other['official-artwork'].front_default,
            id: res.data.id
          }));

          setPokemon(completeData);
          setLoading(false);
        } catch (e) {
          console.error("Terjadi kesalahan : ", e);
          setLoading(false);
        }
      };

      fetch();
    }, []);

    if (loading) return <CircularProgress/>;  

    // console.log(pokemon);

    return (
       <Container style={{display: "flex", flexDirection: "column"}}>
          <Title titleName="List Pokemon"/>

          <Grid container spacing={5} justifyContent={"center"} padding={5}>
            {pokemon.map((poke) => (
              <Grid size={{ xs: 7, md: 4, xl: 3 }} spacing={3} key={poke.id}> 
                <PokemonCard nama={poke.name} image={poke.image}/>
              </Grid>
            ))}
          </Grid>
       </Container>
    )
}

export default PokemonList
