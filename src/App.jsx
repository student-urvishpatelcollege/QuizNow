import './App.css'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import Stats from './components/Stats'
import HowItWorks from './components/HowItWorks'
import GameModes from './components/GameModes'
import EarnBonus from './components/EarnBonus'
import TopUsers from './components/TopUsers'
import Winners from './components/Winners'
import AppPromo from './components/AppPromo'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <GameModes />
      <EarnBonus />
      <Winners />
      <TopUsers />
      <HowItWorks />
      <Stats />
      <AppPromo />
      <Footer />
    </div>
  )
}

export default App
