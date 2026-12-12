import { useNavigate } from 'react-router-dom';
import { useStore, type SessionConfig } from './store';
import { buildSession, DEFAULT_CONFIG } from './session';

export function useStarters() {
  const nav = useNavigate();
  const { setActive } = useStore();
  return {
    practiceIds(title: string, ids: string[], shuffle = true) {
      if (!ids.length) return;
      setActive('practice', buildSession('practice', { ...DEFAULT_CONFIG, title, durationMin: 0, count: ids.length, shuffle }, ids));
      nav('/practice');
    },
    practiceConfig(config: Partial<SessionConfig>) {
      const s = buildSession('practice', { ...DEFAULT_CONFIG, durationMin: 0, ...config });
      if (!s.qids.length) return false;
      setActive('practice', s);
      nav('/practice');
      return true;
    },
    exam(config: SessionConfig) {
      const s = buildSession('exam', config);
      if (!s.qids.length) return false;
      setActive('exam', s);
      nav('/exam');
      return true;
    },
  };
}
