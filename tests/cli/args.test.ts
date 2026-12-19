import {test, describe} from 'node:test'
import assert from 'node:assert/strict';
import {parseCliArgs} from "../../src/cli/args";


describe("parseCliArgs", () => {

    test("parses a command with one URL", () => {
        const args = ['check', 'https://httpbin.org/status/200']
        const expectedResult = {
            command: 'check',
            urls: ['https://httpbin.org/status/200'],
            options: {
                json: false
            }
        }
        const result = parseCliArgs(args)
        assert.deepEqual(result, expectedResult)
    })

    test("parses multiple URLs", () => {
        const args = ['check', 'https://httpbin.org/status/200', 'https://httpbin.org/status/201']
        const expectedResult = {
            command: 'check',
            urls: ['https://httpbin.org/status/200', 'https://httpbin.org/status/201'],
            options: {
                json: false
            }
        }
        const result = parseCliArgs(args)
        assert.deepEqual(result, expectedResult)
    })

    test("sets json option to true", () => {
        const args = ['check', 'https://httpbin.org/status/200', '--json']
        const expectedResult = {
            command: 'check',
            urls: ['https://httpbin.org/status/200'],
            options: {
                json: true
            }
        }
        const result = parseCliArgs(args)
        assert.deepEqual(result, expectedResult)
    })

    test("sets timeout", () => {
        const args = ['check', 'https://httpbin.org/status/200', '--timeout', '1000']
        const expectedResult = {
            command: 'check',
            urls: ['https://httpbin.org/status/200'],
            options: {
                json: false,
                timeout: 1000
            }
        }
        const result = parseCliArgs(args)
        assert.deepEqual(result, expectedResult)
    })

    test("sets interval", () => {
        const args = ['check', 'https://httpbin.org/status/200', '--interval', '5']
        const expectedResult = {
            command: 'check',
            urls: ['https://httpbin.org/status/200'],
            options: {
                json: false,
                interval: 5
            }
        }
        const result = parseCliArgs(args)
        assert.deepEqual(result, expectedResult)
    })

    test("sets multiple options", () => {
        const args = ['check', 'https://httpbin.org/status/200', '--interval', '5', '--timeout', '1000', "--json"]
        const expectedResult = {
            command: 'check',
            urls: ['https://httpbin.org/status/200'],
            options: {
                json: true,
                interval: 5,
                timeout: 1000
            }
        }
        const result = parseCliArgs(args)
        assert.deepEqual(result, expectedResult)
    })

    test("removes url duplicates", () => {
        const args = ['check', 'https://httpbin.org/status/200', 'https://httpbin.org/status/200']
        const expectedResult = {
            command: 'check',
            urls: ['https://httpbin.org/status/200'],
            options: {
                json: false
            }
        }
        const result = parseCliArgs(args)
        assert.deepEqual(result, expectedResult)
    })

    test("throws an error when an interval option is duplicated", () => {
        const args = ['check', 'https://httpbin.org/status/200', '--interval', '5', '--interval']
        assert.throws(() => parseCliArgs(args), /Option --interval was already provided/)
    })

    test("throws an error when a json option is duplicated", () => {
        const args = ['check', 'https://httpbin.org/status/200', '--json', '--json']
        assert.throws(() => parseCliArgs(args), /Option --json was already provided/)
    })

    test("throws an error when command is missing", () => {
        const args: string[] = []
        assert.throws(() => parseCliArgs(args), /No command given/)
    })

    test("throws an error for an unknown command", () => {
        const args = ['command']
        assert.throws(() => parseCliArgs(args), /Invalid command given/)
    })

    test("throws an error for an unknown option", () => {
        const args = ['check', 'https://httpbin.org/status/200', '--random']
        assert.throws(() => parseCliArgs(args), /Unknown option/)
    })

    test("throws an error for missing interval value", () => {
        const args = ['check', 'https://httpbin.org/status/200', '--interval']
        assert.throws(() => parseCliArgs(args), /No value passed for option --interval/)
    })

    test("throws an error for missing timeout value", () => {
        const args = ['check', 'https://httpbin.org/status/200', '--timeout']
        assert.throws(() => parseCliArgs(args), /No value passed for option --timeout/)
    })

    test("throws an error for an invalid interval value", () => {
        const args = ['check', 'https://httpbin.org/status/200', '--interval', 'string']
        assert.throws(() => parseCliArgs(args), /Invalid option value/)
    })

    test("throws an error for a negative interval value", () => {
        const args = ['check', 'https://httpbin.org/status/200', '--interval', "-1"]
        assert.throws(() => parseCliArgs(args), /Option value must be a positive Integer/)
    })

    test("throws an error for a float interval value", () => {
        const args = ['check', 'https://httpbin.org/status/200', '--interval', "0.1"]
        assert.throws(() => parseCliArgs(args), /Option value must be a positive Integer/)
    })

    test("throws an error for an invalid timeout value", () => {
        const args = ['check', 'https://httpbin.org/status/200', '--timeout', 'string']
        assert.throws(() => parseCliArgs(args), /Invalid option value/)
    })

    test("throws an error for a negative timeout value", () => {
        const args = ['check', 'https://httpbin.org/status/200', '--timeout', "-1"]
        assert.throws(() => parseCliArgs(args), /Option value must be a positive Integer/)
    })

    test("throws an error for a float timeout value", () => {
        const args = ['check', 'https://httpbin.org/status/200', '--timeout', "0.1"]
        assert.throws(() => parseCliArgs(args), /Option value must be a positive Integer/)
    })

})