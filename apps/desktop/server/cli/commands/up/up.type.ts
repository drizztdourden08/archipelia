/* @layer server @kind types */
import type { AdminLobby } from '@archipelia/model';
import type { GameWish } from '../../multiworld/multiworld.type';
import type { YamlFile } from '../players/players.type';

type EngineAction = { action: 'use' | 'switch' | 'install'; ap: string; id?: string };

type GameAction = { action: 'have' | 'install'; wish: GameWish; label: string };

type InstalledRow = { apworld: string; version: string };

type LobbyPlan = { action: 'create' | 'reuse' | 'refuse'; existing?: AdminLobby };

type PlayerFiles = { files: YamlFile[]; issues: string[] };

type UpPlan = { engine: EngineAction; games: GameAction[]; lobby: LobbyPlan };

export type { EngineAction, GameAction, InstalledRow, LobbyPlan, PlayerFiles, UpPlan };
