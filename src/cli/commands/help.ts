export function helpCommand(): void {
  console.log(`api-monitor - CLI tool for monitoring API availability

  USAGE:
    api-monitor -- <command> [options] <url...>
    
  COMMANDS:
    check    Check availability of one or more APIs
    help     Display help information
    
  OPTIONS:
    --timeout  <ms>       Request timeout in milliseconds (default: 5000)
    --json                JSON response format
    --interval <seconds>  Repeat API checks at the specified interval in seconds
    
  EXAMPLES:
    api-monitor check https://example.com 
    api-monitor check https://example.com --timeout 3000
    api-monitor check https://example.com https://google.com
    api-monitor check https://example.com --json
  `);
}