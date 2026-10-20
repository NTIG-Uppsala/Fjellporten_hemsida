# Tests

## Before running tests

- Make sure you have installed PlayWright using this guide [Official PlayWright - Installation document](https://playwright.dev/docs/intro) ([2026-10-19 backup archive.org](https://web.archive.org/web/20261019095507/https://playwright.dev/docs/intro))

- You've installed Node.js correctly using this [Installation-guide](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)


## How to run tests using Playwright

<ul>

<li>While having the project open in VS Code, click on the three dots (Check the image below)</li>

![Test setup](../tests/test_images/three_dots_new_terminal_vscode.png)


<li>When you've clicked on the three dots, press "Terminal" and then "New Terminal" as the image below shows</li>

![Test setup](../tests/test_images/new_terminal-vscode.png)


<li>Now a new terminal has appeared. Type this command in the terminal to initialize a new project or adds Playwright to an existing project.</li>

```
npm init playwright@latest

```

<li>When you have typed it into the terminal, choose / confirm:

- TypeScript or JavaScript (default: TypeScript)
- Tests folder name (default: tests, or e2e if tests already exists)
- Add a GitHub Actions workflow (recommended for CI)
- Install Playwright browsers (default: yes)

</li>

</ul>

<p>You can re-run the command later; it does not overwrite existing tests.</p>




## Running the Example Test

By default tests run headless in parallel across Chromium, Firefox and WebKit (configurable in [playwright.config](https://playwright.dev/docs/test-configuration)). Output and aggregated results display in the terminal.


```
npx playwright test
```

You should recieve a result with 6 passing tests and a text saying: To open last HTML report run:

npx playwright show-report

<ul> Tips:

<li>See the browser window: add "--headed".</li>

<li>Run a single project/browser: "--project=chromium".</li>

<li>Run one file: npx playwright test tests/example.spec.ts</li>

<li>Open testing UI: "npx playwright test --ui".</li>

See [Running Tests](https://playwright.dev/docs/running-tests) for details on filtering, headed mode, sharding and retries.

</ul>


## HTML Test Reports

After a test run, the [HTML Reporter](https://playwright.dev/docs/test-reporters#html-reporter) provides a dashboard filterable by the browser, passed, failed, skipped, flaky and more. Click a test to inspect errors, attachments and steps. It auto-opens only when failures occur; open manually with the command below.


```
npx playwright show-report
```

<p>It should look like this!</p>

![Test setup](../tests/test_images/show-report.png)


## Running the Example Test in UI Mode

Run tests with [UI Mode](https://playwright.dev/docs/test-ui-mode) for watch mode, live step view, time travel debugging and more.

```
npx playwright test --ui
```

<p>It should look like this!</p>

![Test setup](../tests/test_images/playwright_ui_mode.png)

See the [detailed guide on UI Mode](https://playwright.dev/docs/test-ui-mode) for watch filters, step details and trace integration.


## Updating Playwright

<p>Update Playwright and download new browser binaries and their dependencies:</p>

```
npm install -D @playwright/test@latest
npx playwright install --with-deps
```

<p>Check your installed version:</p>

```
npx playwright --version
```


## System requirements

<li>Node.js: latest 22.x, 24.x or 26.x.</li>
<li>Windows 11+, Windows Server 2019+ or Windows Subsystem for Linux (WSL).</li>
<li>macOS 14 (Sonoma) or later.</li>
<li>Debian 12 / 13, Ubuntu 22.04 / 24.04 / 26.04 (x86-64 or arm64).</li>