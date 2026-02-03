import Login from "./pages/Login";
import Tickets from "./pages/Tickets";

function App() {
  const token = localStorage.getItem("token");

  return token ? <Tickets /> : <Login />;
}

export default App;
