import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Header from './views/Header';
import Menu from './views/Menu';
import Home from './views/Home';
import Empresa from './views/Empresa';
import Areas from './views/Areas';
import Servicios from './views/Servicios';
import Contacto from './views/Contacto';
import Footer from './views/Footer';
import ScrollButton from './components/ScrollButton';

function App() {
  return (
    <div className="app-shell">
      <Header />
      <Menu />
      <main>
        <Home />
        <Empresa />
        <Areas />
        <Servicios />
        <Contacto />
      </main>
      <Footer />
      <ScrollButton />
    </div>
  );
}

export default App;
