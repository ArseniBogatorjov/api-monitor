import {checkMultipleApis} from "../../services/api-checker.js";
import type {CliOptions} from "../../types/cli-args.js";



export async function checkCommand(urls: string[], options: CliOptions): Promise<boolean> {
  if(urls.length === 0) {
    throw new Error('At least one url is required')
  }

  if(options.interval !== undefined) {
    const intervalMs = options.interval * 1000
    let allChecksSuccessful = true
    let isRunning = true

    const abortController = new AbortController();

    const handler = () => {
      isRunning = false
      abortController.abort()
    }

    process.on("SIGINT", handler)

    try {
      while (isRunning) {
        const checkResult = await runCheck(urls, options)
        allChecksSuccessful = allChecksSuccessful && checkResult
        await wait(intervalMs, abortController.signal)
      }
      return allChecksSuccessful
    } finally {
      process.off("SIGINT", handler);
    }
  }

  return runCheck(urls, options)
}


function wait(intervalMs: number, abortSignal: AbortSignal): Promise<void> {
  if(abortSignal.aborted) {
    return Promise.resolve()
  }

  return new Promise((resolve) => {
    const onAbort = () => {
      clearTimeout(timerId)
      resolve()
    }

    abortSignal.addEventListener("abort", onAbort, { once: true })

    const timerId = setTimeout(() => {
      resolve()
      abortSignal.removeEventListener("abort", onAbort)
    }, intervalMs)

  })
}

async function runCheck(urls: string[], options: CliOptions): Promise<boolean> {
  const responses = await checkMultipleApis(urls, options.timeout)

  const isAllSuccess = responses.every(response => response.status  === "ONLINE")

  if(options.json) {
    if(options.interval !== undefined) {
      for(const response of responses) {
        console.log(JSON.stringify(response))
      }
      return isAllSuccess
    }

    console.log(JSON.stringify(responses, null,2))
    return isAllSuccess
  }



  for (const response of responses) {
    console.log("Checking url:", response.url);
    console.log("Api status:", response.status);

    if (response.httpCode !== undefined) {
      console.log("HTTP code:", response.httpCode);
    }

    if (response.responseTime !== undefined) {
      console.log("Response time:", `${response.responseTime} ms`);
    }

    if (response.status !== "ONLINE") {
      console.log("Error:", response.errorMessage);
    }

    console.log();
  }

  return isAllSuccess;
}