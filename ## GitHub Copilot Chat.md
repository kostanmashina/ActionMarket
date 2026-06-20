## GitHub Copilot Chat

- Extension: 0.49.0 (prod)
- VS Code: 1.121.0 (f6cfa2ea2403534de03f069bdf160d06451ed282)
- OS: win32 10.0.19045 x64
- GitHub Account: kostanmashina

## Network

User Settings:
```json
  "http.systemCertificatesNode": true,
  "github.copilot.advanced.debug.useElectronFetcher": true,
  "github.copilot.advanced.debug.useNodeFetcher": false,
  "github.copilot.advanced.debug.useNodeFetchFetcher": true
```

Connecting to https://api.github.com:
- DNS ipv4 Lookup: 140.82.121.5 (2 ms)
- DNS ipv6 Lookup: Error (3 ms): getaddrinfo ENOTFOUND api.github.com
- Proxy URL: None (1 ms)
- Electron fetch (configured): HTTP 200 (94 ms)
- Node.js https: HTTP 200 (368 ms)
- Node.js fetch: HTTP 200 (119 ms)

Connecting to https://api.githubcopilot.com/_ping:
- DNS ipv4 Lookup: 140.82.113.22 (3 ms)
- DNS ipv6 Lookup: Error (18 ms): getaddrinfo ENOTFOUND api.githubcopilot.com
- Proxy URL: None (5 ms)
- Electron fetch (configured): HTTP 200 (803 ms)
- Node.js https: HTTP 200 (630 ms)
- Node.js fetch: HTTP 200 (681 ms)

Connecting to https://copilot-proxy.githubusercontent.com/_ping:
- DNS ipv4 Lookup: 20.250.119.64 (19 ms)
- DNS ipv6 Lookup: Error (56 ms): getaddrinfo ENOTFOUND copilot-proxy.githubusercontent.com
- Proxy URL: None (6 ms)
- Electron fetch (configured): HTTP 200 (353 ms)
- Node.js https: HTTP 200 (410 ms)
- Node.js fetch: HTTP 200 (451 ms)

Connecting to https://mobile.events.data.microsoft.com: HTTP 404 (138 ms)
Connecting to https://dc.services.visualstudio.com: HTTP 404 (645 ms)
Connecting to https://copilot-telemetry.githubusercontent.com/_ping: HTTP 200 (636 ms)
Connecting to https://copilot-telemetry.githubusercontent.com/_ping: HTTP 200 (613 ms)
Connecting to https://default.exp-tas.com: HTTP 400 (525 ms)

Number of system certificates: 146

## Documentation

In corporate networks: [Troubleshooting firewall settings for GitHub Copilot](https://docs.github.com/en/copilot/troubleshooting-github-copilot/troubleshooting-firewall-settings-for-github-copilot).