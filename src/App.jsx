import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Certificates from "./pages/certificates";
import Experience from "./pages/Experience";

const App = () => {
  return (
    <div className="bg-white text-black dark:bg-[#171d32] dark:text-white transition-all duration-300 h-auto overflow-hidden">
      <Navbar />
      <Home />
      <Certificates />
      <Experience />

      <Footer />
    </div>
  );
};

export default App;
