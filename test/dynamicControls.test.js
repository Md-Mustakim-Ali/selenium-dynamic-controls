const assert = require('assert');
const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

const URL = 'https://the-internet.herokuapp.com/dynamic_controls';
const WAIT_TIMEOUT = 15000;
const USER_NAME = 'Md Mustakim Ali';

describe('Dynamic Controls', function () {
  this.timeout(30000);

  let driver;

  beforeEach(async function () {
    const options = new chrome.Options();
    if (process.env.HEADLESS === 'true') {
      options.addArguments('--headless=new');
    }

    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .build();

    await driver.get(URL);
  });

  afterEach(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  it('Test 1: Remove the checkbox', async function () {
    const checkboxLocator = By.css('#checkbox-example input[type="checkbox"]');
    const removeButtonLocator = By.css('#checkbox-example button');
    const messageLocator = By.id('message');

    // Locate the checkbox and Remove button on the freshly opened page
    const checkbox = await driver.wait(
      until.elementLocated(checkboxLocator),
      WAIT_TIMEOUT
    );
    const removeButton = await driver.wait(
      until.elementLocated(removeButtonLocator),
      WAIT_TIMEOUT
    );

    // Click Remove
    await removeButton.click();

    // Explicitly wait until the checkbox is removed from the DOM
    await driver.wait(until.stalenessOf(checkbox), WAIT_TIMEOUT);

    // Explicitly wait for the confirmation message to appear
    const message = await driver.wait(
      until.elementLocated(messageLocator),
      WAIT_TIMEOUT
    );
    await driver.wait(until.elementIsVisible(message), WAIT_TIMEOUT);

    // Verify the message "It's gone!" appears
    assert.strictEqual(await message.isDisplayed(), true);
    assert.strictEqual(await message.getText(), "It's gone!");

    // Verify the checkbox is no longer on the page
    const remainingCheckboxes = await driver.findElements(checkboxLocator);
    assert.strictEqual(remainingCheckboxes.length, 0);
  });

  it('Test 2: Enable the text field', async function () {
    const textFieldLocator = By.css('#input-example input[type="text"]');
    const enableButtonLocator = By.css('#input-example button');
    const messageLocator = By.id('message');

    // Locate the text field and Enable button on the freshly opened page
    const textField = await driver.wait(
      until.elementLocated(textFieldLocator),
      WAIT_TIMEOUT
    );
    const enableButton = await driver.wait(
      until.elementLocated(enableButtonLocator),
      WAIT_TIMEOUT
    );

    // Verify the text field is initially disabled
    assert.strictEqual(await textField.isEnabled(), false);

    // Click Enable
    await enableButton.click();

    // Explicitly wait until the text field is enabled so we can type in it
    await driver.wait(until.elementIsEnabled(textField), WAIT_TIMEOUT);

    // Type name into the text field
    await textField.sendKeys(USER_NAME);

    // Verify the typed name is present in the field
    assert.strictEqual(await textField.getAttribute('value'), USER_NAME);

    // Explicitly wait for the confirmation message to appear
    const message = await driver.wait(
      until.elementLocated(messageLocator),
      WAIT_TIMEOUT
    );
    await driver.wait(until.elementIsVisible(message), WAIT_TIMEOUT);

    // Verify the message "It's enabled!" appears
    assert.strictEqual(await message.isDisplayed(), true);
    assert.strictEqual(await message.getText(), "It's enabled!");
  });
});
