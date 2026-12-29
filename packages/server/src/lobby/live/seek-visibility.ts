/* @layer core @kind logic */
import type { SeekOptionName, SeekVisibility } from '@drizztdourden08/archipelia-lobby-protocol';
import { SEEK_OPTION_DEFAULTS, SEEK_OPTIONS } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';

const optionOf = ({ setup }: Lobby, name: SeekOptionName): boolean => {
  const value = setup?.options.find((option) => option.name === SEEK_OPTIONS[name])?.value;
  return typeof value === 'boolean' ? value : SEEK_OPTION_DEFAULTS[name];
};

const seekVisibility = (lobby: Lobby): SeekVisibility => ({
  seekersSeeSeekers: optionOf(lobby, 'seekersSeeSeekers'),
  hidersSeeSeekers: optionOf(lobby, 'hidersSeeSeekers'),
  seekersSeeHiders: optionOf(lobby, 'seekersSeeHiders'),
});

export { seekVisibility };
