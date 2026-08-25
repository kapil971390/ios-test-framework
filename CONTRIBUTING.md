# Contributing

Thanks for considering a contribution! A few guidelines to keep the framework easy to reuse:

## Ground rules

- **Keep `src/` app-agnostic.** The framework core should never assume a specific app, company, or set of URLs. App-specific reference code belongs under `examples/`.
- **Follow the existing Page Object Model pattern.** New page objects extend `BasePage` (`src/pages/BasePage.ts`); new tests use `TestHelper` for credentials, waits, and retries.
- **Config is environment-driven.** Don't hardcode device names, URLs, or credentials — add a variable to `.env.template` instead.

## Before opening a PR

```bash
npm install
npm run typecheck
```

Make sure any new native/mobile-web/web test also has a corresponding entry in the relevant `wdio.*.conf.ts` spec glob.

## Reporting bugs / requesting features

Please open a [GitHub issue](https://github.com/kapil971390/ios-test-framework/issues) with:

- What you expected vs. what happened
- Your `EXEC_MODE`, device/iOS version, and relevant `.env` values (redact credentials)
- Steps to reproduce, if applicable

## License

By contributing, you agree that your contributions will be licensed under the project's [MIT License](LICENSE).
