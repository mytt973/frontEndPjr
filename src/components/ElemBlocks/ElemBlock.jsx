import "./ElemBlock.css";
import all from "../../in/allBlock";
import AllBlocks from "../../in/AllBlick2";
export default function ElemBlock({ setElem }) {
  const all1 = all();
  const all2 = AllBlocks();
  const clickH = (e) => {
    const texteCellule = e.currentTarget.textContent;
    setElem(texteCellule);
  };
  function filter() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const rows = document.querySelectorAll("#myTable tbody tr");
    rows.forEach((row) => {
      const cells = row.querySelectorAll("td");
      const rowText = Array.from(cells)
        .map((cell) => cell.textContent.toLowerCase())
        .join(" ");
      row.style.display = rowText.includes(input) ? "" : "none";
    });
  }
  return (
    <>
      <table className="tabDispo" id="myTable">
        <caption>
          Liste des Produits Disponible
          <br />
          <input
            type="text"
            id="searchInput"
            placeholder="Rechercher..."
            onKeyUp={filter}
            width={200}
          ></input>
        </caption>

        <thead className="tabDispo">
          <td>
            <th className="tabDispo">Nom</th>
          </td>
          <td>
            <th className="tabDispo">ID</th>
          </td>
          <td>
            <th className="tabDispo">Dispo</th>
          </td>
        </thead>
        <tbody>
          <tr>
            <td className="tabDispo" onClick={clickH}>
              Air
            </td>
            <td>0.0</td>
            <td>NO</td>
          </tr>
          {all2.map((element, i) => {
            return (
              <tr key={i + "kay"}>
                <td className="tabDispo" onClick={clickH}>
                  {element.title}
                </td>
                <td>{i}</td>
                <td>{element.dispo}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
