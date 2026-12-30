import styles from './Brainstorming.module.css';

type Props = {
  title?: string;
  detail?: string;
  status?: string;
};

export function Brainstorming({
  title = 'LazyNoter is brainstorming your notes, hang tight!...',
  detail = 'Connecting ideas, finding patterns, and making sense of the chaos...',
  status = 'Brewing Thoughts',
}: Props) {
  return (
    <div className={styles.stage} role="status" aria-live="polite">
      <div className={styles.paper}>
        <div className={styles.bubble} aria-hidden="true">
          <span /><span /><span />
        </div>
        <div className={styles.nappy} aria-hidden="true" />
        <h1>{title}</h1>
        <p>{detail}</p>
        <div className={styles.track} aria-hidden="true" />
        <div className={styles.caption}>{status}</div>
      </div>
      <div className={styles.shapes} aria-hidden="true">
        <span /><span /><span />
      </div>
    </div>
  );
}
