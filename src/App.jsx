import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-white text-black dark:bg-[#171d32] dark:text-white transition-all duration-300 h-auto overflow-hidden">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}

export default App;
