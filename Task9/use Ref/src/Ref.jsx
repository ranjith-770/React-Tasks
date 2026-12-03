import React, {useState, useRef} from 'react'

const Ref = () => {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef();
  const prevSecondsRef = useRef();

  const handleStart = () => {
  if (intervalRef.current !== null) return;

  intervalRef.current = setInterval(() => {
    setSeconds((prev) => {
      prevSecondsRef.current = prev;
      return prev + 1;
    });
  }, 1000);
};

const handleStop = () => {
  clearInterval(intervalRef.current);
  intervalRef.current = null;
};

const handleReset = () => {
  handleStop();
  prevSecondsRef.current = null;
  setSeconds(0);
};
  return (
    <div className='container'>
      <h2>
        Current Time: {seconds}s{' '}
       {prevSecondsRef.current !== null && `(Previous: ${prevSecondsRef.current}s)`}
        </h2>

        <div className='group'>
      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
      <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  )
}

export default Ref
