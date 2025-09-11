import { useState } from "react";
import "./style.css";
const EvenOdd = () => {
    const [number, setNumber] = useState("")
    const [value, setValue] = useState()




    const checkHandler = () => {
        if (!number || isNaN(number.trim())) {
            setValue("Please enter a valid value");
        } else {
            setValue("Checking..."); // Optional: show this while waiting

            setTimeout(() => {
                if (Number(number) % 2 === 0) {
                    setValue(`The number ${number} is even`);
                } else {
                    setValue(`The number ${number} is odd`);
                }
            }, 1000); // 1000 ms = 1 second delay
        }
    };

    return (
        <div className="even-odd-container">
            <h1 className="title">Even or Odd Checker</h1>

            <input
                className="number-input"
                type="text"
                placeholder="Enter a number"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
            />

            <button className="check-button" onClick={() => checkHandler()}>Check</button>

            <div className="result-area">
                <div className="result">{value}</div>
            </div>
        </div>
    );
}

export default EvenOdd