import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MemoryScene {
    id: bigint;
    theme: string;
    displayOrder: bigint;
    caption: string;
    assetKey?: string;
}
export type Result = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface FinaleContent {
    loveLetter: string;
    photoKey?: string;
}
export interface backendInterface {
    checkAdminPassword(password: string): Promise<boolean>;
    getFinaleMessage(): Promise<FinaleContent>;
    getMemories(): Promise<Array<MemoryScene>>;
    updateFinaleMessage(loveLetter: string, password: string): Promise<Result>;
    updateMemoryCaption(sceneId: bigint, caption: string, password: string): Promise<Result>;
}
