/* @layer protocol @kind logic */
import { SEMVER } from './is-semver.constants';

const isSemver = (value: string): boolean => SEMVER.test(value);

export { isSemver };
