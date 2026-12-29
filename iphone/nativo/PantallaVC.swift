import Capacitor
import UIKit
import WebKit

// Une la página con la tarjeta: recibe el descanso de pantalla.js y le regresa lo que se tocó con el teléfono bloqueado.
class PantallaVC: CAPBridgeViewController, WKScriptMessageHandler {
    private var cola: Task<Void, Never>?

    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        webView?.configuration.userContentController.add(self, name: "descanso")
        for n in [Notification.Name.descansoCambio, UIApplication.didBecomeActiveNotification] {
            NotificationCenter.default.addObserver(forName: n, object: nil, queue: .main) { [weak self] _ in self?.regresar() }
        }
    }

    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        guard let d = m.body as? [String: Any], let que = d["que"] as? String else { return }
        // El cambio hecho en la pantalla bloqueada manda sobre lo que la página creía.
        if UserDefaults.standard.object(forKey: Descanso.clave) != nil { regresar(); return }
        let antes = cola
        if que == "poner", let fin = d["fin"] as? Double, let total = d["total"] as? Double {
            let f = Date(timeIntervalSince1970: fin / 1000)
            let e = DatosDescanso.ContentState(inicio: f.addingTimeInterval(-total), fin: f,
                ejercicio: d["ejercicio"] as? String ?? "", detalle: d["detalle"] as? String ?? "")
            cola = Task { await antes?.value; await Descanso.uno.poner(e) }
        } else if que == "quitar" {
            cola = Task { await antes?.value; await Descanso.uno.quitar() }
        }
    }

    private func regresar() {
        guard let ms = UserDefaults.standard.object(forKey: Descanso.clave) as? Double else { return }
        webView?.evaluateJavaScript("typeof descansoNativo === 'function' && descansoNativo(\(Int64(ms)))") { r, _ in
            guard (r as? Bool) == true, (UserDefaults.standard.object(forKey: Descanso.clave) as? Double) == ms else { return }
            UserDefaults.standard.removeObject(forKey: Descanso.clave)
        }
    }
}
