import { useSelector } from "react-redux"
import { useParams } from "react-router-dom"
import { selectPokemonById } from "../../RTK/selector"
import FavoriteButton from "../../component/FavoriteButton"
import FlipCard from "../../component/FlipCard"

export default function Detail() {
  const { pokemonId } = useParams();
  const { loading } = useSelector(state => state.pokemon);
  const pokemon = useSelector(selectPokemonById(Number(pokemonId)));

  if (loading) {
    return <div className="text-center">불러오는 중...</div>;
  }

  if (!pokemon) {
    return <div className="text-center">포켓몬을 찾을 수 없습니다.</div>;
  }

  return (
    <div className="bg-white flex flex-col justify-center items-center border py-[30px] px-[60px] rounded-[10px] border-b-[8px] border-r-[8px] border-black">
      <div className="text-[28px] mb-[10px]">
        {pokemon.name}
        <FavoriteButton pokemonId={Number(pokemonId)} />
      </div>
      <div className="whitespace-pre-wrap text-center">{pokemon.description}</div>
      <FlipCard front={pokemon.front} back={pokemon.back} />
    </div>
  );
}
