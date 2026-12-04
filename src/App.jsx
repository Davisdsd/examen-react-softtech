//tabulacionxd
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Comprar from './pages/Comprar'
import Venta from './pages/Venta'
import './App.css'

//aqui estan las rutas de la pagina
//no se que hace el * pero lo deje porque funciona
function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/comprar" element={<Comprar />} />
          <Route path="/venta" element={<Venta />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
