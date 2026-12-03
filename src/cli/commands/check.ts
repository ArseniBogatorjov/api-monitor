import {checkMultipleApis} from "../../services/api-checker.js";
import type {CliOptions} from "../../types/cli-args.js";

export async function checkCommand(urls: string[], options: CliOptions): Promise<boolean> {
  if(urls.length === 0) {
    throw new Error('At least one url is required')
  }

  const responses = await checkMultipleApis(urls, options.timeout)

  const isAllSuccess = responses.every(response => response.status  === "ONLINE")

  if(options.json) {
    console.log(JSON.stringify(responses, null, 2))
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