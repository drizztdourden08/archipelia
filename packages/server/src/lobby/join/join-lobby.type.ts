/* @layer core @kind types */
import type { Failure, GameRef, Hello, IdentityKey, WorldEntry } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember, UploadTrust } from '@archipelia/model';
import type { LobbyLink, Outcome } from '../lobby-service.type';

type TrustRequest = { client: { id: string; name: string }; worlds: WorldEntry[] };

type Assessed = { clientId: string; clientName: string; trust: Outcome<UploadTrust> };

type JoinHello = Hello & { protocolVersion: number; buildCode?: string; game?: GameRef; host?: string; identity?: IdentityKey };

type JoinRequest = { lobby: Lobby; hello: JoinHello; link: LobbyLink; assessed: Assessed };

type ResumeRequest = JoinRequest & { token: string };

type Welcoming = Omit<JoinRequest, 'assessed'> & { member: LobbyMember; token: string; resumed: boolean; notices: Failure[] };

export type { Assessed, JoinHello, JoinRequest, ResumeRequest, TrustRequest, Welcoming };
