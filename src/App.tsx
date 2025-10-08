import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import MapDetail from './pages/MapDetail'
import StrategyBuilder from './pages/StrategyBuilder'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/map/:mapId" element={<MapDetail />} />
        <Route path="/strategy/:mapId" element={<StrategyBuilder />} />
      </Routes>
    </Layout>
  )
}

export default App
