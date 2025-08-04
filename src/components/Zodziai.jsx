import Zodis from "./Zodis";

const Zodziai = () => {
  let pirmas = 'Kriause'
  let antras = 'Obelis'
  let trecias = 'Medis'
  let ketvirtas = 'Kalnas'

  return (
    <div className="zodziai-wrapper">
      <h2>Zodziu analize</h2>
      <Zodis zodis={pirmas} />
      <Zodis zodis={antras} />
      <Zodis zodis={trecias} />
      <Zodis zodis={ketvirtas} />
    </div>
  );
};

export default Zodziai