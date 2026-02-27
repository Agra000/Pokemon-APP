import { useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react';
import axios from 'axios';
import Title from '../components/Title';
import { Button, Container} from '@mui/material';
import ImageSprites from '../components/ImageSprites';
import PokemonStats from '../components/PokemonStats';

function PokemonDetail() {
    const navi = useNavigate();
    const { name } = useParams();
    const [ detail, setDetail ] = useState([]);
    const [ loading, setLoading ] = useState(true);

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);
                setDetail(res.data);
                setLoading(false)
            }catch (e) {
                console.error("di Details : ", e);
                setLoading(false);
            }
        };
        fetch();
    }, [name]);

    if (loading) return <p>Loading.....</p>;

    // console.log(detail);

  return (
    <Container style={{display: "flex", flexDirection: "column"}}>
      <Title titleName={name} />

      <Button
        sx={{
            textAlign: "center",
            color: 'black',
            cursor: "pointer",
            border: "solid 1px black", 
            margin: "15px 25px",
            fontSize: "medium",
            padding: "5px",
            borderRadius: "10px",
            width: '100px',
            transition: "ease-in-out .2s",
            
            '&:hover': {
            color: 'white',
            backgroundColor: 'black'
            }
        }}

        onClick={() => navi(`/`)}
      > 
        Back 
      </Button>

      <Container style={{display: 'flex', paddingTop: '30px', marginBottom: '30px'}}>
        <ImageSprites detail={detail} />
        <PokemonStats detail={detail} />
      </Container>
    </Container>
  )
}

export default PokemonDetail
