# Selenium Assignment — Dynamic Controls

Automates two tests against [the-internet.herokuapp.com/dynamic_controls](https://the-internet.herokuapp.com/dynamic_controls) using **Selenium WebDriver**, **Mocha**, and **explicit waits** (no `driver.sleep()`).

## Tests

1. **Remove the checkbox** — Click **Remove**, assert the message `It's gone!` appears, and confirm the checkbox is no longer on the page.
2. **Enable the text field** — Assert the field starts disabled, click **Enable**, wait until it is editable, type a name, then assert the typed value and the message `It's enabled!`.

Each test opens a fresh browser session and loads the page from scratch.

## Requirements

- Node.js 18+
- Google Chrome

## Setup

```bash
npm install
```

## Run

```bash
npm test
```

## Test results

Both tests passing:

![Terminal showing both tests passing](docs/tests-passing.png)
