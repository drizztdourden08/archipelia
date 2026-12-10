/* @layer protocol @kind logic */
import { SEMVER_PATTERN } from '../schemas/patterns.constants';

const SEMVER = new RegExp(SEMVER_PATTERN);

const isSemver = (value: string): boolean => SEMVER.test(value);

export { isSemver };
