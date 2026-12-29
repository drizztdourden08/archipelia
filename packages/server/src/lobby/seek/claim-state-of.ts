/* @layer core @kind logic */
import type { ClaimState } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbySeekClaim } from '@archipelia/model';

const claimStateOf = ({ answer }: LobbySeekClaim): ClaimState => {
  if (answer === undefined) return 'claimed';
  return answer ? 'confirmed' : 'denied';
};

export { claimStateOf };
