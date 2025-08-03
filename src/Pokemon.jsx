import { useEffect, useState } from "react";
import PokemonList from "./PokemonList";

const Pokemon = () =>{

     const [pokemon, setPokemon] = useState([]);
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState("");
     const [search, setSearch] = useState("");

     const handleInput = (e) =>{
        setSearch(e.target.value)
     }

    const API = "https://pokeapi.co/api/v2/pokemon?limit=124";

    const fetchPokemon = async () =>{
        try {
            const res = await fetch(API);
            const data = await res.json();
            // console.log(data);

            const detailedPokemon = data.results.map( async (currElem)=>{
                const res = await fetch(currElem.url);
                const data = await res.json()
                // console.log(data);
                // console.log(currElem.url)
                return data
            })
            // console.log(detailedPokemon)
            const detailedResponse = await Promise.all(detailedPokemon);
            console.log(detailedResponse)
            setPokemon(detailedResponse)
            setLoading(false)

        } catch (error) {
            console.error(error);
            setLoading(false)
            setError(error);
        }
    }
    useEffect(()=>{
        fetchPokemon()
    },[])

    const searchData = pokemon.filter((currpokemon)=> currpokemon.name.toLowerCase().includes(search.toLowerCase()))

    if(loading){
        return(
            <h1 className="text-center font-bold text-3xl">Loading...</h1>
        )
    }
    if(error){
        return(
            <h1 className="text-center font-bold text-3xl">{error.message}</h1>
        )
    }
return(
    <>
    <section className=" my-20  text-center ">
        <header>
            <h1 className="font-bold text-5xl xm:text-3xl">Lets Catch Pokemon</h1>
        </header>
        <div>
            <input className="px-2 w-70 py-1 mt-2 border-b-4 border-blue-950 rounded bg-white " type="text" placeholder="search pokemon" value={search} onChange={handleInput}  />
        </div>
        <div>
        <ul className="grid xl:grid-cols-4 my-10 h-50 [&>*]:ml-10 xm:grid-cols-1 md:grid-cols-2 xm:text-center ">
            {searchData.map((currElem, Index)=>{
                return(
              <PokemonList  currElem={currElem} />
                )
            })}
        </ul>
        </div>
    </section>
    </>
)
}

export default Pokemon