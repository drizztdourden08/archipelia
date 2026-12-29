/* @layer protocol @kind types */
import type { PictureMime } from '../protocol/seek.type';

type PictureSend = { type: 'picture.send'; seq?: number; mime: PictureMime; data: string; width?: number; height?: number };

type PictureShow = Omit<PictureSend, 'type' | 'seq'> & { type: 'picture.show'; from: string; at: number };

type LiveSend = { type: 'live.send'; seq?: number; data: string; place?: string };

type LiveFrame = Omit<LiveSend, 'type' | 'seq'> & { type: 'live.frame'; from: string };

export type { LiveFrame, LiveSend, PictureSend, PictureShow };
