// This file provides basic type declarations for modules loaded from a CDN via
// an importmap. This satisfies the TypeScript checker in code editors and
// prevents "Cannot find module" errors.

// For @google/genai
declare module '@google/genai' {
  // A simplified enum for the schema types used in this project.
  export enum Type {
    OBJECT = 'OBJECT',
    STRING = 'STRING',
    NUMBER = 'NUMBER',
    INTEGER = 'INTEGER',
    ARRAY = 'ARRAY',
    BOOLEAN = 'BOOLEAN',
    NULL = 'NULL',
    TYPE_UNSPECIFIED = 'TYPE_UNSPECIFIED',
  }

  // A simplified representation of the response from generateContent.
  export interface GenerateContentResponse {
    text: string;
    // other properties exist but are not used in this app.
  }

  // A simplified representation of the request to generateContent.
  export interface GenerateContentRequest {
    model: string;
    contents: string;
    config?: {
      responseMimeType?: 'application/json';
      responseSchema?: object;
    };
  }

  export class GoogleGenAI {
    constructor(config: { apiKey: string });

    models: {
      generateContent(request: GenerateContentRequest): Promise<GenerateContentResponse>;
    };
  }
}

// For react-dom/client
declare module 'react-dom/client' {
  import { ReactNode } from 'react';

  interface Root {
    render(children: ReactNode): void;
    unmount(): void;
  }

  // This defines the shape of the default export from 'react-dom/client'
  // which is what `import ReactDOM from 'react-dom/client'` expects.
  const ReactDOM: {
    createRoot(
      container: Element | DocumentFragment,
      options?: any
    ): Root;
  };

  export default ReactDOM;
}
