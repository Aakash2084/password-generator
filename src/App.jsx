import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [password, setpassword] = useState("example");
  const [length, setLength] = useState(8);
  const [numberAllowed, setnumberAllowed] = useState(false);
  const [charactersAllowed, setsymbolsAllowed] = useState(false);

  const inputRef = useRef(null);

  const handleCopy = () => {
    inputRef.current.select();
    navigator.clipboard.writeText(inputRef.current.value);
  };

  const passwordChange = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charactersAllowed) str += "~`!@#$%^&*()-_=+[{]}|;:'";

    for (let i = 1; i <= length; i++) {
      pass += str.charAt(Math.floor(Math.random() * str.length));
    }

    setpassword(pass);
  }, [length, numberAllowed, charactersAllowed]);

  useEffect(() => {
    passwordChange();
  }, [passwordChange]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 to-gray-700 px-4">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl text-white transition-all duration-300 hover:scale-[1.02]">

        <h1 className="text-2xl font-semibold mb-4 text-center">
          Password Generator
        </h1>

        <div className="flex overflow-hidden rounded-xl border border-gray-300">
          <input
            ref={inputRef}
            type="text"
            readOnly
            value={password}
            className="flex-1 h-14 px-4 bg-transparent text-white placeholder-gray-300 outline-none"
          />

          <button
            onClick={handleCopy}
            className="px-5 bg-blue-600 hover:bg-blue-700 transition"
          >
            Copy
          </button>
        </div>

       
        <div className="mt-5 space-y-4">

         
          <div>
            <input
              type="range"
              min={8}
              max={40}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer"
            />
            <p className="text-sm mt-1 text-gray-300">
              Length: {length}
            </p>
          </div>

          
          <div className="flex items-center gap-4">

            <label className="flex items-center gap-2 text-sm text-gray-200">
              <input
                type="checkbox"
                checked={numberAllowed}
                onChange={() => setnumberAllowed(prev => !prev)}
                className="accent-blue-500 w-4 h-4"
              />
              Numbers
            </label>

            <label className="flex items-center gap-2 text-sm text-gray-200">
              <input
                type="checkbox"
                checked={charactersAllowed}
                onChange={() => setsymbolsAllowed(prev => !prev)}
                className="accent-blue-500 w-4 h-4"
              />
              Symbols
            </label>

          </div>

        </div>
      </div>
    </div>
  );
}

export default App;