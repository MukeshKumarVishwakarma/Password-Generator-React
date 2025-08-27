import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [characterAllowed, setCharAllowed] = useState(false)
  const[upperCase,setUpperCase]=useState(false)
  const[lowerCase,setLowerCase]=useState(false)
  const [password, setPassword] = useState("")

  //useRef hook
  const passwordRef = useRef(null)

  const copyPasswordToClipboard = useCallback(()=> {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,99)
    window.navigator.clipboard.writeText(password)
  },[password])

  const passwordGenerator = useCallback( () => {
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str+="0123456789"
    if(characterAllowed) str+="!@#$%^&*-_+=[]{}~`"
    if(upperCase) str=str.toUpperCase()
    if(lowerCase) str=str.toLowerCase()

  for (let i = 1; i <= length; i++) {
    let char = Math.floor(Math.random() * str.length + 1)
    pass += str.charAt(char)
  }
  setPassword(pass)
  } , [length, numberAllowed, characterAllowed, lowerCase, upperCase, setPassword])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, characterAllowed,passwordGenerator])
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white/10 backdrop-blur-lg rounded-xl shadow-lg p-6 text-orange-400">
        <h1 className="text-center text-2xl font-bold text-white mb-6">🔐 Password Generator</h1>

        <div className="flex shadow rounded-lg overflow-hidden mb-6">
          <input
            type="text"
            value={password}
            className="w-full py-2 px-4 outline-none bg-white text-gray-800 text-sm font-mono"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 font-medium transition-all"
          >
            Copy
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center justify-between">
            <label htmlFor="length" className="text-white font-medium">Length: {length}</label>
            <input
              id="length"
              type="range"
              min={6}
              max={100}
              value={length}
              className="w-2/3 accent-orange-400 cursor-pointer"
              onChange={(e) => setLength(e.target.value)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <label htmlFor="numberInput" className="text-white font-medium">Include Numbers</label>
            <input
              type="checkbox"
              id="numberInput"
              defaultChecked={numberAllowed}
              onChange={() => setNumberAllowed((prev) => !prev)}
              className="h-4 w-4 accent-orange-500"
            />
          </div>

          <div className="flex items-center justify-between">
            <label htmlFor="characterInput" className="text-white font-medium">Include Symbols</label>
            <input
              type="checkbox"
              id="characterInput"
              defaultChecked={characterAllowed}
              onChange={() => setCharAllowed((prev) => !prev)}
              className="h-4 w-4 accent-orange-500"
            />
          </div>

          <div className="flex items-center justify-between">
            <label htmlFor="convertUpper" className="text-white font-medium">Uppercase</label>
            <input
              type="checkbox"
              id="convertUpper"
              defaultChecked={upperCase}
              onChange={() => setUpperCase((prev) => !prev)}
              className="h-4 w-4 accent-orange-500"
            />
          </div>

          <div className="flex items-center justify-between">
            <label htmlFor="convertLower" className="text-white font-medium">Lowercase</label>
            <input
              type="checkbox"
              id="convertLower"
              defaultChecked={lowerCase}
              onChange={() => setLowerCase((prev) => !prev)}
              className="h-4 w-4 accent-orange-500"
            />
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default App;
