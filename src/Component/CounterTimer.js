import React, { useEffect, useState, useRef } from 'react'
import './CounterTimer.css'

function CounterTimer() {
  const [time, setTime] = useState(0); 
  const [isActive, setActive] = useState(false);
  const [ispause, setIspause] = useState(false);
  const intervalRef = useRef(null);

  const handleInput = (event) => {
    setTime(parseInt(event.target.value) * 60);
  };

  const FormatTime = () => {
    const min = String(Math.floor(time / 60)).padStart(2, '0');
    const sec = String(time % 60).padStart(2, '0');
    return `${min} : ${sec}`;
  };

  const handleStart = () => {
    setActive(true);
    setIspause(false);
  };

  useEffect(() => {
    if (isActive && !ispause && time > 0) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    } else if (time === 0) {
      clearInterval(intervalRef.current);
      setActive(false);
      if (isActive) {
        alert('time is up');
      }
    }

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [isActive, ispause, time]);

  const handlepause = () => {
    setIspause(!ispause);
  };

  const handlreset = () => {
    clearInterval(intervalRef.current);
    setActive(false);
    setIspause(false);
    setTime(0);
  };

  return (
    <div className='countdown-timer'>
      <h1>Countdown Timer</h1>
      <div className='timer-display'>
        <input 
          type='number' 
          placeholder='Enter your time in Numbers (minutes)' 
          onChange={handleInput} 
        />
        <div>{FormatTime()}</div>
        <div>{time} seconds</div>
        <div className='Timer-controls'>
          <button onClick={handleStart}>Start</button>
<button onClick={handlepause} disabled={!isActive}>
  {ispause ? 'Resume' : 'Pause'}
</button>
          <button onClick={handlreset}>Reset</button>
        </div>
      </div>
    </div>
  );
}

export default CounterTimer;
