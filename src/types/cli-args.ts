export interface CliArgsObj {
  command: "check" | "help",
  urls: string[],
  options: CliOptions
}


export interface CliOptions {
  timeout?: number
  interval?: number
  json: boolean
}