
function Loader({ text = "LOADING GAMES" }) {
  return (
    <div className="loader-container">
      <div className="loader-spinner"></div>
      <p>{text}</p>
    </div>
  );
}

export default Loader;
