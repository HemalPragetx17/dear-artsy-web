import { IApplicationState } from "@/store/state/app-state";
import CryptoJS from "crypto-js";

const isClient = typeof window !== "undefined" && typeof window.localStorage !== "undefined";

export const loadStorage = (): IApplicationState | undefined => {
    // Prevent access during SSR
    if (!isClient) return undefined;

    const encryptedStore = localStorage.getItem("dima-handle-admin-state");
    try {
        if (!encryptedStore) {
            return undefined;
        }

        const cipher = process.env.NEXT_CIPHER;
        if (!cipher) {
            console.warn('NEXT_CIPHER is not set. Skipping decryption of persisted state.');
            return undefined;
        }

        const bytesStore = CryptoJS.AES.decrypt(encryptedStore, cipher);
        const serializedStore = bytesStore.toString(CryptoJS.enc.Utf8);
        if (!serializedStore) return undefined;
        return JSON.parse(serializedStore) as IApplicationState;
    } catch (error) {
        console.error('Error while reading persisted state from localStorage:', error);
        return undefined;
    }
};

export const saveStorage = (state: IApplicationState) => {
    if (!isClient) return;
    try {
        const serializedState = JSON.stringify(state);
        const cipher = process.env.NEXT_CIPHER;
        if (!cipher) {
            console.warn('NEXT_CIPHER is not set. Skipping encryption of persisted state.');
            return;
        }
        const encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(serializedState), cipher).toString();
        localStorage.setItem("dima-handle-admin-state", encrypted);
    } catch (error) {
        console.error('Error while saving persisted state to localStorage:', error);
    }
};