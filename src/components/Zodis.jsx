import './Zodziai.css';

const Zodis = ({ zodis }) => {
  const ilgis = zodis.length;
  return (
    <div className="zodis-box">
      <p><strong>Zodis:</strong>{zodis}</p>
      <p><strong>Ilgis:</strong>{ilgis}</p>
    </div>
  );
};

export default Zodis