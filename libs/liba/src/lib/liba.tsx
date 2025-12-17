import styles from './liba.module.css';
import { Libb } from '@test/libb';

export function Liba() {
  return (
    <>
      <div className={styles['container']}>
        <h1>Welcome to Liba!</h1>
      </div>
      <Libb />
    </>
  );
}
