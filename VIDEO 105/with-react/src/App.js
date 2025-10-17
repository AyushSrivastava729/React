import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  // A new state with name value whose state can be changed usind set value and its default value is zero
  const [value, setValue] = useState(0)
  return (
    <div className="App">
      <Navbar logoText="CodeWithAyush" />
      <div className='value'>{value}</div>
      <button onClick={() => { setValue(value + 1) }}>Click me</button>
      <Footer />
    </div>
  );
}

export default App;
