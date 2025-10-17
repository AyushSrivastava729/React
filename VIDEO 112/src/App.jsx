import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  //  const[name,setName]=useState("Ayush")
  //const[form,setform]=useState({email:"",phone:""})
  const [form, setform] = useState({})

  const handleClick = () => {
    alert("Hey I am clicked")
  }

  const handleMouseOver = () => {
    alert("Hey I am a Mouse Over")
  }
  const handleChange = (e) => {
    // setName(e.target.value)
    //setform(e.target.name)
    // since setForm is asynchronous in nature and takes time to run and console.log runs before finishing the setform.
    setform({ ...form, [e.target.name]: e.target.value })
    console.log(form)

  }

  return (
    <>
      <div className="button">
        <button onClick={handleClick}>Click Me</button>
      </div>

      {/* <div className="red" onMouseOver={handleMouseOver}>
        I am red div
      </div> */ }
      <input type="text" name='email' value={form.email ? form.email : ""} onChange={handleChange} />
      <input type="text" name='phone' value={form.phone ? form.phone : ""} onChange={handleChange} />
    </>
  )
}

export default App
