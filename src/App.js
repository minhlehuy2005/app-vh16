import logo from "./logo.svg";
import "./App.css";

function App() {
  return (
    <>
      <h2>Bảng thông tin sinh viên</h2>
      <table border="1" cellpadding="8" cellspacing="0">
        <tr>
          <th>STT</th>
          <th>Họ và tên</th>
          <th>Lớp</th>
          <th>Điểm</th>
        </tr>
        <tr>
          <td>1</td>
          <td>Nguyễn Văn A</td>
          <td>12A1</td>
          <td>8.5</td>
        </tr>
        <tr>
          <td>2</td>
          <td>Trần Thị B</td>
          <td>12A2</td>
          <td>9.0</td>
        </tr>
        <tr>
          <td>3</td>
          <td>Lê Văn C</td>
          <td>12A3</td>
          <td>7.8</td>
        </tr>
      </table>
    </>
  );
}

export default App;
