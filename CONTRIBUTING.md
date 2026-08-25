# Contributing

Thanks for considering a contribution! A few guidelines to keep the framework easy to reuse:

## Ground rules

- **Keep `src/` app-agnostic.** The framework core should never assume a specific app, company, or set of URLs. App-specific code belongs under `apps/<name>/` (see the app registry in `src/config/app-registry.ts`).
- **Follow the existing Page Object Model pattern.** New page objects extend `BasePage` (`src/pages/BasePage.ts`); new tests use `TestHelper` for credentials, waits, and retries.
- **Config is environment-driven.** Don't hardcode device names, URLs, or credentials — add a variable to `.env.template` instead.

## Before opening a PR

```bash
npm install
npm run typecheck
```

New app-specific tests don't need any wdio config changes — the specs glob is derived from `APP_NAME` automatically. If you're adding a new app, prefer `npm run onboard` over hand-rolling the folder structure.

## Reporting bugs / requesting features

Please open a [GitHub issue](https://github.com/kapil971390/ios-test-framework/issues) with:

- What you expected vs. what happened
- Your `EXEC_MODE`, device/iOS version, and relevant `.env` values (redact credentials)
- Steps to reproduce, if applicable

## License

By contributing, you agree that your contributions will be licensed under the project's [MIT License](LICENSE).
