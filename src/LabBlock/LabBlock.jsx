import ConductorBlock from "./ConductorBlock/ConductorBlock";
import "./LabBlock.css";
const LabBlock = () => {
  return (
    <div className="lab-stand">
      <div className="lab-column">
        <h3>Выбор резистора</h3>
        <hr></hr>
        <ConductorBlock value="1" resistance="56" />
        <ConductorBlock value="2" resistance="22" />
        <ConductorBlock value="3" resistance="0.3" />
        <ConductorBlock value="4" resistance="25.5" />
        <ConductorBlock value="5" resistance="5.1" />
      </div>

      <div className="lab-column">
        <h3>Выбор температуры</h3>
        <hr></hr>
        <p>Установите температуру для эксперимента:</p>
        <div className="temperature">
          <b>50℃</b>
          <div>
            <input
              type="range"
              id="tepm"
              name="temperature"
              min="20"
              max="160"
            />
            <label for="tepm">Temperature</label>
          </div>
        </div>
      </div>

      <div className="lab-column">
        <h3>Результат</h3>
        <hr></hr>
        <p>Сопротивление при выбранной температуре:</p>
        <div className="resultValue">90 Ом</div>
      </div>
    </div>
  );
};
export default LabBlock;
