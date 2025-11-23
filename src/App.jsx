
import { useState } from "react";
import jerryimgs from "./assets/tom/52bf1701d96156d5222c03592b65c06a.jpg";
import tomimgs from "./assets/tom/92a62f0221f58fe503a15fcb13f5c107.jpg";

const StateProcess = () => {

  // Bulb 
  const [bulb, setBulb] = useState(true)

  const changebul = () => {
    setBulb(!bulb)
  }

  const style = {
    backgroundColor: bulb ? "green" : "red",
    color: bulb ? "black" : "white",
  }

  // Image state
  const [pic, setPic] = useState(true);

  const changepic = () => {
    setPic(!pic)
  }

  //shape

  const [shaping,setShaping] = useState(false);

  const changeshape =()=>{
    setShaping(!shaping)
  }

  //text

  const [show, setShow] = useState(false);
  const textchange =()=>{
    setShow(!false)
  }
//number
  const [num,setNum]= useState(true)
  const numchange =()=>{
    setNum(!num)
  }
//fibonacci number
 const [count, setCount] = useState(0);

  const fib = [0, 1, 1, 2, 3, 5, 8, 13];


 

  return (
    <>
      {/* BULB SECTION */}
      <div className="flex gap-8 flex-col p-10 justify-center items-center">
        {bulb ? 
          <div className= "bg-black text-white rounded-full flex justify-center items-center w-50 h-50 p-10">
            <p className="text-2xl">Bulb OFF</p>
          </div>  
          

           : <div className="bg-yellow-300 text-white rounded-full flex justify-center items-center w-50 h-50 p-10">
            <p className="text-2xl">Bulb ON</p>
          </div>
        }

        <button  className="p-1.5 w-30 rounded " style={style} onClick={changebul}>  {bulb ? "ON" : "OFF"} </button>
      </div>

      {/* IMAGE SECTION */}
      <div className="flex gap-8 flex-col p-10 justify-center items-center">
         <img src={pic ? tomimgs : jerryimgs}  className="w-60 h-70 rounded-lg" alt=""/>

        

        <button className="p-2 bg-blue-400 rounded text-white" onClick={changepic}> {pic ? "Show Jerry" : "Show Tom"} </button>
      </div>

     
      {/*shape*/}
<div className="items-center justify-center flex flex-col ">


  {shaping ? 
    
  <div className="bg-pink-400 text-white rounded-full  justify-center items-center w-40 h-40">
    </div>
   
 
    :<div className="bg-sky-300 text-white aspect-square  justify-center items-center w-40 h-40">
    </div>
  }
  

 <button className="p-2 ml-4 mt-4 bg-black text-white rounded w-40"  onClick={changeshape}>
  {shaping ? "square" : "circle"}
</button>
 </div><br />

  {/*text*/}

<div className="flex flex-col items-center justify-center">
  <p className="text-3xl font-extrabold bg-blend text-red-600">{show ? "I LOVE MY DADA" : ""}</p>

  <div>
  <button className="p-2 ml-4 mt-4 bg-amber-900 text-white rounded w-40"  onClick={(textchange) => setShow(!show)}>  {show ? "Hide Text" : "Show Text"}  </button>  
</div>
</div><br />
 {/*number*/}
 <div className="flex flex-col items-center justify-center">
<p className="text-3xl text-green-600 font-extrabold">{num? "": "06/27/13"}</p>

<div>
  <button className="p-2 ml-4 mt-4 bg-purple-900 text-white rounded w-40"  onClick={(numchange) => setNum(!num)}>{num? "show my date":"hide my date"}</button>
</div>


 </div>


{/*fibonacci*/}
 <div className="p-8 flex flex-col items-center gap-4">

      <h1 className="text-3xl">{count}</h1>

      <p className="text-xl">  {fib.includes(count) ? "Fibonacci Number" : "Not Fibonacci"}</p>

      <div className="flex gap-3">

       
        <button className="bg-green-600 text-white px-4 py-2 rounded font-extrabold" onClick={() => {
            if (count < 20) {
              setCount(count + 1);
            }
          }}
       
           > + </button>

       
        <button className="bg-red-600 text-white px-4 font-extrabold py-2 rounded"
          onClick={() => {
            if (count > 0) {
              setCount(count - 1);
            }
          }}
           >- </button>

        
        <button className="bg-blue-600 text-white p-2.5 rounded" onClick={() => setCount(0)} >  Reset </button>

      </div>
    </div>
</>
  );
};

export default StateProcess;
