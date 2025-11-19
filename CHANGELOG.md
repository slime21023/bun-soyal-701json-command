# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2024-11-19

### Added
- Initial release of SOYAL 701 JSON Command Library
- Complete TypeScript type definitions for all commands
- Command builder with fluent API
- TCP client for 701Server communication
- Data validation utilities
- Comprehensive documentation
- Working examples and tests

### Features
- Support for 9 main commands (1000, 1001, 1004, 1021, 1022, 1024, 2000, 3002, 3003)
- Type-safe command building
- Automatic parameter validation
- Zero external dependencies
- Bun.js runtime support

### Documentation
- Complete API reference
- Quick start guide
- Basic usage examples
- Advanced usage patterns
- Command test suite

### Changed (Code Organization)
- **Documentation moved to `docs/` folder**:
  - `API.md` - Complete API reference
  - `QUICKSTART.md` - Quick start guide
  - `PROJECT_SUMMARY.md` - Project summary
- **English as primary language**:
  - README updated to English
  - package.json description updated
  - Code comments being standardized to English
- **Removed** root-level documentation files (moved to docs/)
- **Updated** .gitignore to allow docs/ folder

### Project Structure
```
bun-soyal-701json-command/
├── docs/                  # Documentation folder
│   ├── API.md            # Complete API reference
│   ├── QUICKSTART.md     # Quick start guide
│   └── PROJECT_SUMMARY.md # Project details
├── examples/              # Example code
│   ├── basic-usage.ts
│   ├── test-commands.ts
│   └── advanced-usage.ts
├── src/                   # Source code
│   ├── types.ts
│   ├── validators.ts
│   ├── command-builder.ts
│   ├── tcp-client.ts
│   └── index.ts
├── index.ts               # Library entry point
├── package.json
├── README.md              # Main documentation (English)
└── CHANGELOG.md           # This file
```

### Technical Stack
- Bun.js v1.2.5+
- TypeScript 5.x
- Zero runtime dependencies

### Supported Controllers
- AR716E (TCP/IP)
- AR821E (LCD)
- AR829E
- AR727H
- AR401E
- All SOYAL E-series controllers

## Migration Guide

If you were using documentation from the root directory:
- `QUICKSTART.md` → now in `docs/QUICKSTART.md`
- `PROJECT_SUMMARY.md` → now in `docs/PROJECT_SUMMARY.md`
- New: `docs/API.md` for complete API reference

All code functionality remains unchanged. Only documentation organization has been improved.
