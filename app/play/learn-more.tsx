import { publisherName } from '../../lib/bytedepth/sources';
import styles from './play.module.css';

export function LearnMore({ source, topic = false }: { source: string; topic?: boolean }) {
  return <a className={styles.learnMore} href={source} target="_blank" rel="noreferrer">
    {topic ? 'Learn more about this topic' : 'Learn more'} <span>· {publisherName(source)}</span> <span aria-hidden="true">↗</span>
  </a>;
}
