# SOYAL 701 JSON Command Library – Project Summary

## Overview

This project delivers a type-safe, Bun.js + TypeScript toolkit for issuing SOYAL 701Server JSON commands. It focuses on developer ergonomics, complete typings, and production-ready reliability for access-control integrations.

## Tech Stack

- **Runtime**: Bun v1.2.5+
- **Language**: TypeScript 5.x
- **Runtime deps**: None (dev-only `@types/bun`)

## Core Modules

### 1. Type System (`src/types.ts`)
- Full TypeScript coverage for all command/response shapes
- Enumerations for message codes, controller families, access modes
- Helper types for HEX strings and datetime formats

### 2. Validators (`src/validators.ts`)
- HEX/card UID/date validation helpers
- Range checks for nodes, areas, doors, PINs
- `DateTimeHelper` for formatting/parsing
- Central `validateCommand` with granular errors (`ValidationError`)

### 3. Command Builder (`src/command-builder.ts`)
- Fluent API with method chaining covering 9 core commands
- Auto validation + JSON serialization helpers
- Convenience methods (open/close door, read version, etc.)

### 4. TCP Client (`src/tcp-client.ts`)
- Bun native TCP sockets
- Connection lifecycle management
- Send/receive with timeout & debug logging
- One-shot helper (`sendCommandOnce`)

### 5. Entry Points (`src/index.ts`, `index.ts`)
- Barrel exports for types/validators/builder/client
- Default export bundling key classes/factories

## Examples & Docs

| File | Focus |
|------|-------|
| `examples/basic-usage.ts` | Command building, validation, TCP hints |
| `examples/test-commands.ts` | Exhaustive coverage of all commands |
| `examples/advanced-usage.ts` | Guest/device/event manager utilities |
| `README.md` | Features, quick start, API highlights |
| `docs/QUICKSTART.md` | Hands-on walkthroughs, troubleshooting |
| `docs/API.md` | Detailed API reference |
| `docs/PROJECT_SUMMARY.md` | Architectural overview (this file) |

## Supported Commands

| Command | Description |
|---------|-------------|
| 1000 | Read 701Server version |
| 1001 | Query controller online status |
| 1004 | Remote IO control (open/close doors) |
| 1021 | Create/update guest credentials |
| 1022 | Delete guest |
| 1024 | Delete guest range |
| 2000 | Raw HEX protocol passthrough |
| 3002 | Create event log |
| 3003 | Set controller clock |

## Testing Status

- `bun run examples/test-commands.ts` ✅ – All commands validated, JSON verified
- `bun run examples/basic-usage.ts` ✅ – End-to-end demo succeeds

## Product Highlights

1. **Type Safety** – Comprehensive typings, intelligent hints, compile-time guardrails
2. **Developer Experience** – Fluent API, descriptive method names, extensive helpers
3. **Reliability** – Built-in validation, timeout handling, explicit errors
4. **Flexibility** – Batch commands, raw protocol access, custom payload injection
5. **Zero Runtime Dependencies** – Lean footprint leveraging Bun native features

## Use Cases

- Visitor management (provisioning / deprovisioning)
- Door/IO control automations
- Controller fleet monitoring & diagnostics
- Event logging pipelines (access, attendance)
- Third-party system integrations via standardized JSON

## Performance & Compatibility

- High performance via Bun’s runtime
- Works with SOYAL AR series (AR716E, AR821E, AR829E, AR727H, AR401E, etc.)
- System requirements: Bun ≥1.2.5, TypeScript 5.x, Windows/Linux/macOS

## Code Quality

- TypeScript strict mode
- Consistent linted style + JSDoc annotations
- Clear modular separation (types, validators, builder, TCP)

## Repository Layout

```
bun-soyal-701json-command/
├── src/
│   ├── types.ts
│   ├── validators.ts
│   ├── command-builder.ts
│   ├── tcp-client.ts
│   └── index.ts
├── examples/
│   ├── basic-usage.ts
│   ├── test-commands.ts
│   └── advanced-usage.ts
├── docs/
│   ├── README.md
│   ├── QUICKSTART.md
│   ├── API.md
│   └── PROJECT_SUMMARY.md
├── README.md
├── package.json
└── CHANGELOG.md
```

Approx. 2,500 lines of TypeScript/Markdown content.

## Quick Start

```bash
bun install
bun dev                  # Basic walkthrough
bun test                 # Command coverage
bun run example:advanced # Advanced scenario
```

## Roadmap Ideas

- Additional 701Server commands & custom extensions
- Optional WebSocket / HTTP transports
- Command queue & retry middleware
- CLI tooling / config-driven flows
- Automated docs/tests generation

## License

MIT License

## Summary

The SOYAL 701 JSON Command Library offers a production-ready, type-safe toolkit for integrating 701Server-based access-control systems. With rich documentation, thorough examples, and zero runtime dependencies, it is well-suited for visitor management, automation, and third-party integrations.
