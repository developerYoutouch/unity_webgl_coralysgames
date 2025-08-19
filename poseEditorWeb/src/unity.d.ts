declare global {
  interface UnityProgress {
    (gameInstance: any, progress: number): void;
  }

  interface UnityLoaderType {
    instantiate(
      canvasId: string,
      jsonUrl: string,
      onProgress?: UnityProgress
    ): any;
  }

  const UnityLoader: UnityLoaderType;
}

export {};
