import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './styles/App.css'
import AddLotteryComponent from './components/AddLotteryComponent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AddLotteryComponent></AddLotteryComponent>
    </>
  )
}

export default App
