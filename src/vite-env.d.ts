/// <reference types="vite/client" />

declare module '*.+(png|jpg|jpeg|gif|svg|webp)' {
  const value: string;
  export default value;
}
