import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [length, setlength] = useState(6);
  const [isallowNumber, setisallowNumber] = useState(false);
  const [characters, setcharacters] = useState(false);
  const [password,setpassword]= useState("")
  const passref= useRef(null);
  const passwordgenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZ" + "abcdefghijklmnopqrstuvwxyz";

    if (isallowNumber) str += "0123456789";
    if (characters) str += "!@#$%^&*()_+";
    for (let i = 0; i < length; i++) {
      const p = Math.floor(Math.random() * str.length);
      pass = pass + str.charAt(p);
    }
    return pass;
  }, [length, isallowNumber, characters]);
  useEffect(() =>{
  passwordgenerator();
  },[length,isallowNumber,characters,passwordgenerator])
  
  const copytoclipboard = ()=>{
    if(passref.current){
      passref.current.select();
      window.navigator.clipboard.writeText(passref.current.value)
    }
  }

  return (
    <div className="w-10/16  mx-auto shadow-md rounded-2xl px-4 my-4  bg-gray-700 py-5">
      <>
      <h1 className="text-3xl text-white text-center uppercase mt-5 mb-6 ">
        PASSWORD GENERATOr
      </h1>
      <div className="w-full max-w-md mx-auto shadow-md  flex  rounded-2xl  my-2 text-gray-800 ooverflow-hidden justify-between gap-1 ">
        <input
          type="text"
          className="bg-gray-800 w-full outline-none rounded-lg  text-white ring-1 shadow-2xl px-2  placeholder-gray-400"
          placeholder=" password"
          readOnly
          ref={passref}
          value={passwordgenerator()}
        />
        <div className="">
          <button className="bg-orange-500 text-white px-2 py-1.5 ring-1 ring-orange-900 rounded-lg "onClick={copytoclipboard}>Copy Password</button>
        </div>
      </div>
      <div className=" flex items-center flex-row text-center justify-center mt-5 gap-5 mb-10">
        <input
          type="range"
          min={5}
          max={15}
          onChange={(e) => {
            setlength(e.target.value);
          }}
        />
        <label htmlFor="length">Length:{length}</label>
        <div className="flex gap-1">
          <input
            type="checkbox"
            checked={isallowNumber}
            onChange={(e) => {
              setisallowNumber(e.target.checked);
            }}
          />
          <label htmlFor="number"className="capitalize">Number</label>
        </div>
        <div className="flex gap-1">
          <input
            type="checkbox"
            className="capitalize"
            checked={characters}
            onChange={(e) => {
              setcharacters(e.target.checked);
            }}
          />
          <label htmlFor="characters" className="capitalize"> special Characters</label>
        </div>
      </div>
    </>
    </div>
  );
}

export default App;
