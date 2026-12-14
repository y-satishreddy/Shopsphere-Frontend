import "./App.css";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
function App() {
  return (
    <>
      <MainLayout>
        <Shop />
      </MainLayout>
    </>
  );
}

export default App;
