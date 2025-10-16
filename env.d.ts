/// <reference types="vite/client" />
interface ImportMetaEnv {
    readonly VITE_APP_MAIL_API_URL: string;
    readonly VITE_APP_MAIL_API_TOKEN: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
