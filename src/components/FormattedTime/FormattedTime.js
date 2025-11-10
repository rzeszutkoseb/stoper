import styles from './FormattedTime.module.scss';

const pad = (n, len = 2) => String(n).padStart(len, '0');

const formatTime = (msTotal) => {
  const hours = Math.floor(msTotal / 3600000);
  const minutes = Math.floor((msTotal % 3600000) / 60000);
  const seconds = Math.floor((msTotal % 60000) / 1000);
  const ms = msTotal % 1000; 

 
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(ms, 3)}`;
};

const FormattedTime = ({ time }) => {
  return (
    <div className={styles.time}>
      {formatTime(time)}
    </div>
  );
};

export default FormattedTime;
