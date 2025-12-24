import React, { useEffect, useState } from 'react';

const App = () => {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime + 10);
      }, 10);
    }
    else if (!running){
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [running]);

  return (
    <div className='flex flex-col items-center justify-center h-screen w-screen'>
      <h1>Stopwatch</h1>

      <div className=''>
        <span>{("0" + Math.floor((time / 60000) % 60)).slice(-2)}:</span>
        <span>{("0" + Math.floor((time / 1000) % 60)).slice(-2)}:</span>
        <span>{("0" + Math.floor((time / 10) % 100)).slice(-2)}</span>
      </div>

      <div className=''>
        {running ? (<button className='bg-blue-600 ease-in-out duration-400 hover:bg-blue-400 border rounded-md ml-2 p-1' onClick={() => setRunning(false)}>Stop</button>) : (<button className='bg-blue-600  ease-in-out duration-400 hover:bg-blue-400 border rounded-md p-1' onClick={() => setRunning(true)}>Start</button>)}
        
        
        <button className='bg-blue-600 ease-in-out duration-400 hover:bg-blue-400 border rounded-md ml-2 p-1' onClick={() => setTime(0)}>Reset</button>
      </div>
    </div>
  );
};

export default App;
