const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const chromedriver = require("chromedriver");
const assert = require("assert");

const PAGE_URL = "https://the-internet.herokuapp.com/dynamic_controls";
const WAIT_MS = 10000;

describe("Dynamic Controls", function () {
  /** @type {import("selenium-webdriver").WebDriver} */
  let driver;

  beforeEach(async function () {
    const options = new chrome.Options();
    options.addArguments("--headless=new", "--window-size=1280,800");

    const service = new chrome.ServiceBuilder(chromedriver.path);

    driver = await new Builder()
      .forBrowser("chrome")
      .setChromeOptions(options)
      .setChromeService(service)
      .build();

    await driver.get(PAGE_URL);
  });

  afterEach(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  it("Test 1: Remove the checkbox", async function () {
    const removeButton = await driver.findElement(By.css("#checkbox-example button"));
    await removeButton.click();

    const message = await driver.wait(
      until.elementLocated(By.id("message")),
      WAIT_MS
    );
    await driver.wait(until.elementTextContains(message, "It's gone!"), WAIT_MS);

    const messageText = await message.getText();
    assert.strictEqual(messageText.trim(), "It's gone!");

    const checkboxes = await driver.findElements(By.id("checkbox"));
    assert.strictEqual(
      checkboxes.length,
      0,
      "Checkbox should no longer be on the page"
    );
  });

  it("Test 2: Enable the text field", async function () {
    const input = await driver.findElement(By.css("#input-example input"));
    const enabledAtStart = await input.isEnabled();
    assert.strictEqual(enabledAtStart, false, "Text field should start disabled");

    const enableButton = await driver.findElement(By.css("#input-example button"));
    await enableButton.click();

    await driver.wait(until.elementIsEnabled(input), WAIT_MS);

    const name = "NaN";
    await input.clear();
    await input.sendKeys(name);

    const typedValue = await input.getAttribute("value");
    assert.strictEqual(typedValue, name);

    const message = await driver.wait(
      until.elementLocated(By.id("message")),
      WAIT_MS
    );
    await driver.wait(until.elementTextContains(message, "It's enabled!"), WAIT_MS);

    const messageText = await message.getText();
    assert.strictEqual(messageText.trim(), "It's enabled!");
  });
});
