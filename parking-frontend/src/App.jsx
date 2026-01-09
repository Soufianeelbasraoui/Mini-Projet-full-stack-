import { useState } from 'react'
import './App.css'
import Dashboard from './Dashboard/Dashboard'
import Header from './Header/Header'
import Footer from './Footer/Footer'

function App() {
  
  const [freeSlots, setFreeSlots] = useState(0);

  const updateFreeSlots = (count) => {
    setFreeSlots(count);
  };

  return (
    <div className="parking-container bg-light min-vh-100 d-flex flex-column">
    
      <Header freeSlots={freeSlots} />
      <main className="flex-grow-1 py-4">
        <div className="">
      
          <Dashboard onStatsChange={updateFreeSlots} /> 
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
