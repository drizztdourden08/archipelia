/* @layer renderer-app @kind logic */
import type { CodeGroup, LobbyStageCode } from '../LobbyStage.type';

const groupCodes = (codes: readonly LobbyStageCode[]): CodeGroup[] =>
  codes.reduce<CodeGroup[]>((groups, code) => {
    const group = groups.find((entry) => entry.section === code.section);
    if (group) group.codes.push(code);
    else groups.push({ section: code.section, codes: [code] });
    return groups;
  }, []);

export { groupCodes };
