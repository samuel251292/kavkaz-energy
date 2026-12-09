/// <reference types="vite/client" />
declare const __SITE_URL__: string;
interface ImportMetaEnv {
  /** Optional endpoint that receives JSON POSTs from newsletter / contact / partner forms */
  readonly VITE_FORM_ENDPOINT?: string;
}
