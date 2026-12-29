import XCTest

// Prueba en el simulador: marca una serie, bloquea el teléfono y toca los botones de la tarjeta.
final class PruebaUI: XCTestCase {
    func foto(_ n: String) {
        let a = XCTAttachment(screenshot: XCUIScreen.main.screenshot()); a.name = n; a.lifetime = .keepAlways; add(a)
    }
    func testDescansoBloqueado() {
        let app = XCUIApplication(), sb = XCUIApplication(bundleIdentifier: "com.apple.springboard")
        app.launchArguments = ["-prueba"]; app.launch()
        for t in ["Allow", "Permitir"] { let b = sb.buttons[t]; if b.waitForExistence(timeout: t == "Allow" ? 25 : 1) { b.tap(); break } }
        foto("1-app"); sleep(2)
        XCUIDevice.shared.perform(NSSelectorFromString("pressLockButton")); sleep(3)
        XCUIDevice.shared.press(.home); sleep(3)
        foto("2-bloqueado")
        for t in ["Allow", "Permitir"] where sb.buttons[t].exists { sb.buttons[t].tap(); sleep(1) }
        let mas = sb.buttons["+15s"]
        XCTAssertTrue(mas.waitForExistence(timeout: 10), sb.debugDescription)
        mas.tap(); sleep(2); foto("3-mas15")
        sb.buttons["Omitir"].tap(); sleep(3); foto("4-omitido")
        XCTAssertFalse(sb.buttons["Omitir"].exists)
        app.activate(); sleep(3); foto("5-regreso")
    }
}
