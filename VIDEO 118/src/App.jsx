import { useState, useCallback } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  const [count, setCount] = useState(0)
  const [count2, setCount2] = useState(0)
  const [adjective, setadjective] = useState("good")

  //  const getAdjective = () => {
  //    return "another" + count
  //  }

  const getAdjective = useCallback(() => {
    return "another" + count
  }, [count],)
  
  //In dependency array we will write the count so that the function will get freezed, until the count written in the dependency array changes.


  // In Javascript two same function written are not equal, which means when App.jsx is re-rendering, the function getAdjective is changed,which means Navbar will thought that prop has been changed, and which means Navbar.jsx will re-render and to prevent from this problem we will use usecallback hook to freeze the function i.e, the get Adjective is same at every re-render.



  return (
    <>
      <Navbar adjective={"good"} getAdjective={getAdjective} />
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
