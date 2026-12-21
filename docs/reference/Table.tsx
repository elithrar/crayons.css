import { Table } from "crayons.css";
import "crayons.css/styles.css";

export default function Credits() {
  return (
    <Table caption="Band credits">
      <thead>
        <tr>
          <th scope="col">Musician</th>
          <th scope="col">Instrument</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Mina</th>
          <td>Drums</td>
        </tr>
        <tr>
          <th scope="row">Lou</th>
          <td>Keys</td>
        </tr>
      </tbody>
    </Table>
  );
}
