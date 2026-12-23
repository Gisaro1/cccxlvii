import { useState } from "react";
interface User{
    name:string
    role:string
    era:string
    book:string
}
const historicalBiblePeople = {
  abraham: { name: "Abraham", role: "Patriarch", era: "Patriarchal period", book: "Genesis" },
  moses: { name: "Moses", role: "Prophet and leader", era: "Exodus", book: "Exodus" },
  deborah: { name: "Deborah", role: "Prophetess and judge", era: "Judges", book: "Judges" },
  david: { name: "David", role: "King", era: "United Monarchy", book: "1 Samuel" },
  solomon: { name: "Solomon", role: "King", era: "United Monarchy", book: "1 Kings" },
  isaiah: { name: "Isaiah", role: "Prophet", era: "Divided Monarchy", book: "Isaiah" },
  esther: { name: "Esther", role: "Queen", era: "Persian period", book: "Esther" },
  daniel: { name: "Daniel", role: "Prophet and official", era: "Babylonian exile", book: "Daniel" },
  nehemiah: { name: "Nehemiah", role: "Governor", era: "Post-exilic period", book: "Nehemiah" },
  paul: { name: "Paul", role: "Apostle", era: "First century AD", book: "Acts" }
};

function SearchLab() {
    const [input,setInput] = useState<User[]>(Object.values(historicalBiblePeople))
    function HandleInput(e: React.KeyboardEvent<HTMLInputElement>){
        setInput(Object.values(historicalBiblePeople).filter(item => item.name.toLowerCase().includes(e.currentTarget.value)))
    }
  return (
    <div className="bg-[#030613] h-screen flex items-center justify-center font-mono text-cyan-600 text-lg flex-col">
        <h1 className="font-bold text-2xl pb-4">Search Names</h1>
        <div className="bg-[#06101d] px-8 py-3 rounded-lg w-fit">
            <input type="text" placeholder="Everything.." className="w-full outline-none" onKeyUp={HandleInput} />
        </div>
        {Object.values(input).map(char => (
            <p key={char.book}>{char.name}</p>
        ))}
    </div>
  )
}

export default SearchLab