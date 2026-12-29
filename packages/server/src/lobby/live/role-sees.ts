/* @layer core @kind logic */
import type { LiveRole, LiveRound } from './live.type';

const hiderShows = ({ phase, visibility }: LiveRound, named: boolean): boolean => named && visibility.seekersSeeHiders && phase !== 'hiding';

const roleSees = (round: LiveRound, from: string, to: string, named: boolean): boolean => {
  const sender = round.roleOf(from);
  const receiver: LiveRole = round.roleOf(to) === 'hider' ? 'hider' : 'seeker';
  if (sender === 'none') return false;
  if (sender === 'seeker') return receiver === 'seeker' ? round.visibility.seekersSeeSeekers : round.visibility.hidersSeeSeekers;
  return receiver === 'hider' || hiderShows(round, named);
};

export { roleSees };
