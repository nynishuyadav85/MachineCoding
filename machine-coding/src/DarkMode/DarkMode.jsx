import { useState } from 'react'
import './style.css'

const DarkMode = () => {

    const [isToogle, setIsToogel] = useState(true)

    function toggleTheme() {
        setIsToogel(!isToogle)
    }

    return (
        <div className={`container ${isToogle ? 'light-mode' : 'dark-mode'}  `}>
            <h1>Dark Mode</h1>
            <div className='toogle-container'>
                <label className='switch'>
                    <input type='checkbox' onChange={() => toggleTheme()} />
                    <span className='slider round'></span>
                </label>
                <span className="mode-text">
                    <h3>{isToogle ? "Light Mode" : "Dark Mode"}</h3>
                </span>
            </div>

        </div>
    )
}

export default DarkMode