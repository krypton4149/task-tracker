import { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectFilteredTasks } from '../store/selectors';

/**
 * Mock "Share" — copies a summary of current task list to clipboard.
 */
export function ShareMock() {
  const [copied, setCopied] = useState(false);
  const tasks = useSelector(selectFilteredTasks);

  const handleShare = async () => {
    const text = tasks.length
      ? tasks
          .map((t) => `- [${t.completed ? 'x' : ' '}] ${t.title}${t.category ? ` #${t.category}` : ''}`)
          .join('\n')
      : 'No tasks to share.';
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert('Could not copy to clipboard.');
    }
  };

  return (
    <div className="share-mock" role="group" aria-label="Share task list">
      <button
        type="button"
        className="btn btn-ghost"
        onClick={handleShare}
        aria-label="Copy task list to clipboard"
        title="Copy list (mock share)"
      >
        {copied ? 'Copied!' : 'Share list'}
      </button>
    </div>
  );
}
