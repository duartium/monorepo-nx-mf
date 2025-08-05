import {
  ApiResponse,
  Character,
  useCharactersContext,
  useFetch,
} from '@monorepoNxMf/shared';

const CharacterList = () => {
  const { setCharacters } = useCharactersContext();

  const { data, loading, error } = useFetch<ApiResponse>(
    'https://rickandmortyapi.com/api/character',
  );

  const saveData = () => {
    if (data) setCharacters(data.results);
  };

  if (loading) {
    return <p>loading...</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div>
      <h2>Character</h2>
      <ul>
        {data?.results.map((character: Character) => (
          <li key={character.id}>
            <img src={character.image} alt={character.name} />
            <p>{character.name}</p>
            <p>{character.species}</p>
          </li>
        ))}
      </ul>
      <button onClick={saveData}>Save Data To Context</button>
    </div>
  );
};

export default CharacterList;
