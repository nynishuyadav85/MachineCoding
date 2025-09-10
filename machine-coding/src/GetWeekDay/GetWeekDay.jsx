import { useState } from "react"

const GetWeekDay = () => {
    const [days, setDays] = useState('');
    const [selectedDays, setSelectedDays] = useState('');

    let updateDate = (e) => {
        setSelectedDays(e.target.value)
    }


    let handleChange = () => {
        if (selectedDays) {
            let date = new Date(selectedDays)
            const weekDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
            let day = weekDays[date.getDay()]
            setDays(day)
        }
    }

    return (
        <div>
            <h1> Get Weekday</h1>
            <input
                type='date'
                onChange={updateDate}
            />
            <button onClick={() => handleChange()}>Find Day</button>
            <span>{days}</span>
        </div>
    )
}

export default GetWeekDay