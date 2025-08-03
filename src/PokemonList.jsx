const PokemonList = ({ currElem}) =>{
    return(
        <>

        <li className="shadow-md flex flex-col items-center  justify-center shadow-black pb-5 h-90 w-70 transition-transform hover:scale-110 duration-1000 hover:brightness-125  m-5  bg-white " key={currElem.id}>
            <figure>
           <img className="w-30 " src={currElem.sprites.other.dream_world.front_default} alt="img.png" />
            </figure>
            <h1 className="font-bold mt-1 xm:text-xs">{currElem.name}</h1>
            <div>
            <p className="bg-green-500 text-white px-2 py-1 rounded-3xl ">
                {currElem.types.map((currType)=> currType.type.name ).join(", ")}
            </p>
            </div>
            <div className="flex mt-2 [&>*]:m-1">
                <p className="text-md font-semibold">Height: <span className="font-black"> {currElem.height}</span></p>
                <p className="text-md font-semibold">Weight: <span className="font-black"> {currElem.weight}</span></p>
                <p className="text-md font-semibold">Speed <span className="font-black">{currElem.stats[5].base_stat}</span></p>

            </div>
            <div className="flex mt-2 [&>*]:m-1">
                            <div>
                <p className="font-bold text-xs">
                    {currElem.base_experience}
                </p>
                <span className="font-bold text-xs">Experience</span>
            </div>
            <div>
                <p className="font-bold text-xs">
                    {currElem.stats[1].base_stat}
                </p>
                 <span className="font-bold text-xs">Attack</span>
            </div>
            <div>
                <p className="font-bold text-xs">
                    {currElem.abilities.map((abilityinfo)=> abilityinfo.ability.name )}
                </p>
                <span className="font-bold text-xs"> Ability </span>
            </div>
            </div>
        </li>
        </>
    )
}
export default PokemonList