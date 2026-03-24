import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// import './App.css'

function App() {

  const [tittle, setTittle] = useState("");
  const [details, setDetails] = useState("");

  const submitHandler = (e) =>{
    e.preventDefault();
    console.log(tittle, details);
    setTittle('');
    setDetails('');
  }

  
  const [count, setCount] = useState(0)

  return (
    <div className='h-screen  bg-black lg:flex text-white'>
      <form onSubmit={(e)=>submitHandler(e)} 
      className='flex gap-4 lg:w-1/2 flex-col items-start p-10'>
        <h1 className='text-4xl font-bold'>Add New Note</h1>
          
        {/* Input for Notes Heading */}
        <input type='text' 
        placeholder="Enter Notes Heading"
        className='px-5 py-2 w-full border-2 text-black rounded'
        value={tittle}
        onChange={(e)=>{
          setTittle(e.target.value);
        }}/>

        <textarea  placeholder='Enter Details' 
        className='px-5 py-2 h-32 w-full text-black border-2 h-10 rounded'
        value={details}
        onChange={
          (e)=>{
            setDetails(e.target.value);
          }
        }
        />

        <button className='px-5 py-2 w-full bg-white text-black rounded'>Add Notes</button>
        
      </form>

      <div className='lg:w-1/2 lg:border-l-2 p-10'>
      <h1 className='text-3xl font-bold'>Your Notes</h1>
      <div className='flex flex-wrap gap-5 mt-5 h-full overflow-auto'>
        <div className='h-52 w-40 rounded-2xl bg-white'></div>
      </div>
      </div>
    </div>
  )}
export default App
