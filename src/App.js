import { useEffect, useState } from 'react';
import styles from './App.module.scss';
import FormattedTime from './components/FormattedTime/FormattedTime';

const App = () => {
  const [time, setTime] = useState(0);

  const [timer, setTimer] = useState(null);

  const start = () => {
    if (timer) return; 
    const id = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1);
    setTimer(id);
  };

  const stop = () => {
    if (!timer) return;
    clearInterval(timer);
    setTimer(null);
  };

  const reset = () => {
    setTime(0);
  };

  useEffect(() => {
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [timer]);

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Stoper</h1>
      <FormattedTime time={time} />

      <div className={styles.buttons}>
        <button className={styles.btn} onClick={start}>Start</button>
        <button className={styles.btn} onClick={stop}>Stop</button>
        <button className={styles.btn} onClick={reset}>Reset</button>
      </div>
    </div>
  );
};

export default App;
