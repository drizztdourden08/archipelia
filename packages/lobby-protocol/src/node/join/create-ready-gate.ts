/* @layer protocol @kind logic */
import type { LobbyLink } from './join.type';

const createReadyGate = (link: LobbyLink) => {
  const flags = { uploaded: false, approved: false, sent: false };

  const fire = () => {
    if (!flags.uploaded || !flags.approved || flags.sent) return;
    flags.sent = true;
    link.send({ type: 'ready', ready: true });
  };

  return {
    uploaded: () => {
      flags.uploaded = true;
      fire();
    },
    approved: () => {
      flags.approved = true;
      fire();
    },
  };
};

export { createReadyGate };
