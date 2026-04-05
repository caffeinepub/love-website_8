import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LoveLetter {
    content: string;
}
export interface Metadata {
    title: string;
    subtitle: string;
}
export interface backendInterface {
    addLoveLetter(content: string): Promise<void>;
    getLoveLetters(): Promise<Array<LoveLetter>>;
    getMetadata(): Promise<Metadata>;
}
