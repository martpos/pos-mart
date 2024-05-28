declare namespace NodeJS {
  interface Global {
    log: typeof console.log;
    mart: string;
  }
}

declare var log: typeof console.log;
declare var mart: string;
