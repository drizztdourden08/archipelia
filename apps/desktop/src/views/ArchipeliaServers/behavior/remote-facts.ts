/* @layer renderer-app @kind logic */
import type { FactsPanelFact } from '@drizztdourden08/tessera/composites';
import type { LobbyServerEntry } from '@archipelia/model';
import { formatPin } from '../../../lobbies/format-pin';
import type { LobbyServerTest } from '../../../lobbies/lobbies.type';
import { NO_PIN, REACH_TEXT } from '../ArchipeliaServers.constants';

const lobbyTlsText = ({ tls, homeOnly }: NonNullable<LobbyServerTest['info']>): string => {
  if (homeOnly) return REACH_TEXT.homeOnly;
  return tls ? 'On' : 'Off';
};

const remoteFacts = (entry: LobbyServerEntry, test: LobbyServerTest | undefined): FactsPanelFact[] => {
  const facts: FactsPanelFact[] = [
    { label: 'Address', value: entry.url, mono: true, copyable: 'server address' },
    entry.certSha256
      ? { label: 'Certificate pin', value: formatPin(entry.certSha256), mono: true, copyable: 'certificate pin' }
      : { label: 'Certificate pin', value: NO_PIN },
  ];
  if (test?.info) facts.push({ label: 'Server', value: `${test.info.name} ${test.info.version}` }, { label: 'Lobby TLS', value: lobbyTlsText(test.info) });
  const last = test?.message ?? entry.lastTest?.message;
  return last ? [...facts, { label: 'Last test', value: last }] : facts;
};

export { remoteFacts };
