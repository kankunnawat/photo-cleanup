import XCTest

@MainActor
final class MarketingCaptureUITests: XCTestCase {
    func testCaptureP5() throws {
        let app = XCUIApplication()
        app.launchArguments = ["-iCloudNoticeDismissed", "NO"]
        app.launch()
        XCTAssertTrue(app.staticTexts["Before you start"].waitForExistence(timeout: 15))
        Thread.sleep(forTimeInterval: 20)
    }

    func testCaptureP1() throws {
        let app = XCUIApplication()
        app.launchToHome()
        app.buttons["mode.swipe"].tap()
        let row = app.buttons.matching(identifier: "months.row").firstMatch
        XCTAssertTrue(row.waitForExistence(timeout: 10))
        Thread.sleep(forTimeInterval: 4)
        row.tap()
        let card = app.descendants(matching: .any).matching(identifier: "deck.card").firstMatch
        XCTAssertTrue(card.waitForExistence(timeout: 10))
        card.swipeRight()
        Thread.sleep(forTimeInterval: 5)
        card.swipeLeft()
        Thread.sleep(forTimeInterval: 5)
        if app.buttons["deck.done"].exists { app.buttons["deck.done"].tap() }
        XCTAssertTrue(app.buttons["apply.run"].waitForExistence(timeout: 10))
        Thread.sleep(forTimeInterval: 7)
    }
}
