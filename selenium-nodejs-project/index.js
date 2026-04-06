const { Builder, By } = require("selenium-webdriver");

async function getLinks() {
  // Step 1: Launch browser
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    // Step 2: Open website
    await driver.get("https://example.com");

    // Step 3: Find all <a> tags
    let elements = await driver.findElements(By.tagName("a"));

    console.log("Links found:\n");

    // Step 4: Extract href
    for (let el of elements) {
      let link = await el.getAttribute("href");
      if (link) console.log(link);
    }

  } catch (err) {
    console.log(err);
  } finally {
    // Step 5: Close browser
    await driver.quit();
  }
}

getLinks();