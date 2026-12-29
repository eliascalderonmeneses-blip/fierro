// Lo comparten la app y la tarjeta: datos del descanso y botones de la pantalla bloqueada.
import ActivityKit
import AppIntents
import Foundation
import UserNotifications

struct DatosDescanso: ActivityAttributes {
    struct ContentState: Codable, Hashable {
        var inicio: Date
        var fin: Date
        var ejercicio: String
        var detalle: String
    }
}

extension Notification.Name { static let descansoCambio = Notification.Name("descansoCambio") }

actor Descanso {
    static let uno = Descanso()
    // Cambio hecho desde la pantalla bloqueada que la app aún no conoce: milisegundos del nuevo fin, 0 = omitido.
    static let clave = "descansoPendiente"

    func poner(_ e: DatosDescanso.ContentState) async {
        let c = ActivityContent(state: e, staleDate: e.fin)
        let vivas = Activity<DatosDescanso>.activities.filter { $0.activityState == .active || $0.activityState == .stale }
        if let a = vivas.first {
            await a.update(c)
        } else {
            do { _ = try Activity.request(attributes: DatosDescanso(), content: c) }
            catch { NSLog("Fierro tarjeta: \(error.localizedDescription)") }
        }
        await avisar(e)
    }

    func quitar() async {
        UNUserNotificationCenter.current().removePendingNotificationRequests(withIdentifiers: ["descanso"])
        for a in Activity<DatosDescanso>.activities { await a.end(nil, dismissalPolicy: .immediate) }
    }

    func ajustar(_ segundos: Int) async {
        guard let a = Activity<DatosDescanso>.activities.first else { return }
        var e = a.content.state
        // Si ya terminó, sumar tiempo cuenta desde ahora.
        e.fin = max(e.fin, .now).addingTimeInterval(Double(segundos))
        guard e.fin > .now else { return await omitir() }
        if e.inicio >= e.fin { e.inicio = .now }
        await poner(e)
        apuntar(e.fin.timeIntervalSince1970 * 1000)
    }

    func omitir() async { await quitar(); apuntar(0) }

    private func apuntar(_ ms: Double) {
        UserDefaults.standard.set(ms, forKey: Self.clave)
        NotificationCenter.default.post(name: .descansoCambio, object: nil)
    }

    private func avisar(_ e: DatosDescanso.ContentState) async {
        let centro = UNUserNotificationCenter.current()
        let q = e.fin.timeIntervalSinceNow
        guard q > 0 else { return }
        guard (try? await centro.requestAuthorization(options: [.alert, .sound])) == true else { return }
        // Mientras se pedía permiso el descanso pudo omitirse.
        guard Activity<DatosDescanso>.activities.contains(where: { $0.content.state.fin == e.fin }) || !ActivityAuthorizationInfo().areActivitiesEnabled else { return }
        let resta = e.fin.timeIntervalSinceNow
        guard resta > 0 else { return }
        let n = UNMutableNotificationContent()
        n.title = "¡Listo, siguiente serie!"
        n.body = [e.ejercicio, e.detalle].filter { !$0.isEmpty }.joined(separator: " · ")
        n.sound = .default
        try? await centro.add(UNNotificationRequest(identifier: "descanso", content: n,
            trigger: UNTimeIntervalNotificationTrigger(timeInterval: resta, repeats: false)))
    }
}

struct AjustarDescanso: LiveActivityIntent {
    static let title: LocalizedStringResource = "Ajustar descanso"
    static let isDiscoverable = false
    @Parameter(title: "Segundos") var segundos: Int
    init() {}
    init(_ s: Int) { segundos = s }
    func perform() async throws -> some IntentResult { await Descanso.uno.ajustar(segundos); return .result() }
}

struct OmitirDescanso: LiveActivityIntent {
    static let title: LocalizedStringResource = "Omitir descanso"
    static let isDiscoverable = false
    func perform() async throws -> some IntentResult { await Descanso.uno.omitir(); return .result() }
}
