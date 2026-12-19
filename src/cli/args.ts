import type {CliArgsObj, CliOptions} from "../types/cli-args.js";

function checkOptionValue(value: string): number {
  const numberValue = Number(value)

  if(Number.isNaN(numberValue)) {
    throw new Error('Invalid option value')
  } else if (!Number.isInteger(numberValue) || numberValue <= 0) {
    throw new Error('Option value must be a positive Integer')
  }

  return numberValue
}

export function getCliArgs(): string[] {
  return process.argv.slice(2)
}

export function parseCliArgs(args: string[]): CliArgsObj {
  const [command, ...rest] = args

  if(command === undefined) {
    throw new Error("No command given")
  }

  if(command !== 'help' && command !== 'check') {
    throw new Error('Invalid command given')
  }

  let options: CliOptions = {
    json: false
  }

  const urls: string[] = []
  const usedOptions = new Set<string>()
  
  for(let i = 0; i < rest.length; i++) {
    const arg = rest[i]

    if(arg === undefined) {
      throw new Error("No url or options given")
    }

    if(arg === '--timeout' || arg === '--interval') {

      if (usedOptions.has(arg)) {
        throw new Error(`Option ${arg} was already provided`)
      }
      usedOptions.add(arg)

      const rawValue = rest[i + 1]

      if(rawValue === undefined) {
        throw new Error(`No value passed for option ${arg}`)
      }

      const parsedValue = checkOptionValue(rawValue)
      const optionName = arg === '--interval' ? 'interval' : 'timeout'

      options[optionName] = parsedValue

      i++
    } else if (arg === '--json') {

      if (usedOptions.has(arg)) {
        throw new Error(`Option ${arg} was already provided`)
      }
      usedOptions.add(arg)

      options.json = true

    } else if (arg.startsWith('-')) {
      throw new Error('Unknown option')
    } else {
      urls.push(arg)
    }
  }

  const uniqueUrls = [...new Set(urls)]

  return {
    command,
    urls: uniqueUrls,
    options
  }
}