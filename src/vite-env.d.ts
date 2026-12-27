/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional: URL that receives enquiry form submissions (future backend). */
  readonly VITE_ENQUIRY_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
