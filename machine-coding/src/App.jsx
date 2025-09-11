import EvenOdd from './EvenOdd/EvenOdd'
import DarkMode from './DarkMode/DarkMode'
import GetWeekDay from './GetWeekDay/GetWeekDay'
import ToggleButton from './ToggleButton/ToggleButton'
import CharacterCounter from './CharacterCounter/CharacterCounter'

function App() {
  // const [text, setText] = useState("")
  // const [chips, setChips] = useState([])

  // const clickHandaler = (e) => {
  //   if (e.key === "Enter" && text.trim()) {
  //     e.preventDefault();
  //     setChips([...chips, text.trim()]);
  //     setText("");
  //   }
  // };

  // const removeChip = (indexToRemove) => {
  //   setChips(chips.filter((_, index) => index !== indexToRemove));
  // };

  return (
    <>
      {/* <EvenOdd /> */}
      {/* Chips Input
      <div>
        <input
          type='text'
          placeholder='type input and press enter'
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={clickHandaler}
        />
      </div>
      {chips.map((chip, idx) => (
        <div
          key={idx}
        >

          <span>{chip}</span>
          <button
            onClick={() => removeChip(idx)}
          >X</button>
        </div>
      ))} */}

      {/* <DarkMode /> */}
      {/* <GetWeekDay /> */}
      {/* <ToggleButton /> */}
      <CharacterCounter />

    </>
  )
}

export default App
