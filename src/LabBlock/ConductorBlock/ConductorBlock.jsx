import "./ConductorBlock.css";
const ConductorBlock = (props) => {
  return (
    <div className="conductor-block">
      <h1>R{props.value}</h1>
      <p>Номинальное сопротивление: {props.resistance}</p>
      <p>ТКС: </p>
    </div>
  );
};
export default ConductorBlock;
