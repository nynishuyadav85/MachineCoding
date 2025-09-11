import React, { useState } from 'react'



function useToggle(initialValue = false) {
    const [value, setValue] = useState(initialValue)
    const toggle = () => setValue(prev => !prev)
    return [value, toggle]
}

const ToggleButton = () => {
    const [isOn, toggle] = useToggle(false)
    return (
        <div>
            <button onClick={toggle}>{isOn ? 'ON' : 'OFF'}</button>
        </div>
    )
}

export default ToggleButton