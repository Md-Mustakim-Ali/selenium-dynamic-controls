# Selenium Dynamic Controls Assignment

Automated end-to-end tests using **Selenium WebDriver** and **Mocha** for [https://the-internet.herokuapp.com/dynamic_controls](https://the-internet.herokuapp.com/dynamic_controls).

## Tests Automated

1. **Test 1: Remove the checkbox**
   - Clicks the **Remove** button.
   - Uses explicit waits (`until.stalenessOf`, `until.elementLocated`, `until.elementIsVisible`) until the checkbox is removed and the confirmation message appears.
   - Verifies that the message `"It's gone!"` is displayed and the checkbox is no longer present on the page.

2. **Test 2: Enable the text field**
   - Verifies that the text field is initially disabled.
   - Clicks the **Enable** button and uses an explicit wait (`until.elementIsEnabled`) until the field becomes interactive.
   - Types the name (`Md Mustakim Ali`) into the text field.
   - Verifies that the typed name is in the field and that the message `"It's enabled!"` appears.

## Rules Followed

- Uses **explicit waits** (`driver.wait(...)`) exclusively.
- Does **not** use `driver.sleep()`.
- Each test runs on a **freshly opened page** via Mocha's `beforeEach` and `afterEach` hooks.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- Google Chrome installed locally (Selenium 4's built-in Selenium Manager handles ChromeDriver automatically)

## How to Run

```bash
git clone https://github.com/Md-Mustakim-Ali/selenium-dynamic-controls.git
cd selenium-dynamic-controls
npm install
npm test
```

To run in headless mode:

```bash
# PowerShell
$env:HEADLESS="true"; npm test

# macOS / Linux / Git Bash
HEADLESS=true npm test
```

## Test Results

![Terminal showing both Selenium tests passing](screenshots/test-results.png)
