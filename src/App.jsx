import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [length, setLength] = useState(0);
    const [num, setNum] = useState(false);
    const [character, setCharacter] = useState(false);
    const [pass, setPass] = useState("Password");
    const [copied, setCopied] = useState(false);

    const GeneratorPasword = () => {
        let range = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
        if (num) {
            range = range + "0123456789";
        }
        if (character) {
            range += `!"#$%&'()*+,-./:;<=>?@[\\]^_\`{|}~`;
        }

        let res = "";
        const size = range.length - 1;
        for (let i = 0; i < length; i++) {
            const randind = Math.floor(Math.random() * (size - 0 + 1)) + 0;
            res += range[randind];
        }

        return res;
    };

    useEffect(() => {
        setPass(GeneratorPasword());
    }, [length, num, character]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-pink-50 p-6">
            <h1 className="text-4xl font-extrabold text-pink-600 mb-8 drop-shadow-md text-center">
                💖 Password Generator 💖
            </h1>

            <div className="w-full max-w-md flex flex-col gap-5 bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-pink-200">
                <input
                    type="text"
                    name="Password"
                    placeholder="✨ Your password appears here ✨"
                    value={pass}
                    readOnly
                    disabled
                    className="w-full px-5 py-3 border-2 border-pink-300 rounded-2xl shadow-inner focus:outline-none focus:ring-4 focus:ring-pink-300 placeholder:text-pink-400 font-semibold text-pink-600"
                />

                <button
                    className="bg-pink-400 text-white font-bold py-3 rounded-2xl shadow-lg hover:bg-pink-500 hover:scale-105 transition transform"
                    onClick={() => {
                        navigator.clipboard.writeText(pass);
                        setCopied(true);
                        setTimeout(() => {
                            setCopied(false);
                        }, 2000);
                    }}
                >
                    {copied ? "✅ Copied!" : "Copy Password 💌"}
                </button>

                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="Length"
                        className="text-pink-500 font-bold text-lg"
                    >
                        🎛 Password Length
                    </label>
                    <input
                        type="range"
                        id="Length"
                        min="0"
                        max="32"
                        value={length}
                        onChange={(e) => setLength(Number(e.target.value))}
                        className="w-full h-3 rounded-full accent-pink-400 cursor-pointer"
                    />
                </div>

                <div className="flex gap-4 items-center mt-3">
                    <label className="flex items-center gap-2 text-pink-500 font-semibold">
                        <input
                            type="checkbox"
                            name="Numbers"
                            className="w-5 h-5 accent-pink-400"
                            onChange={() => setNum((prev) => !prev)}
                        />
                        Include Numbers 🔢
                    </label>

                    <label className="flex items-center gap-2 text-pink-500 font-semibold">
                        <input
                            type="checkbox"
                            name="Character"
                            className="w-5 h-5 accent-pink-300"
                            onChange={() => setCharacter((prev) => !prev)}
                        />
                        Include Symbols ✨
                    </label>
                </div>

                <p className="text-pink-400 mt-4 font-medium text-center text-sm">
                    Make your passwords cute & strong! 💖🌸
                </p>
            </div>
        </div>
    );
}

export default App;
