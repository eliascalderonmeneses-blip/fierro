import ActivityKit
import SwiftUI
import WidgetKit

private let azul = Color(red: 0.24, green: 0.545, blue: 0.973)

struct Boton: ButtonStyle {
    var lleno = false
    func makeBody(configuration c: Configuration) -> some View {
        c.label.font(.system(size: 16, weight: .semibold)).foregroundStyle(.white)
            .frame(maxWidth: .infinity, minHeight: 40)
            .background(lleno ? azul : Color(white: 0.2), in: RoundedRectangle(cornerRadius: 10))
            .opacity(c.isPressed ? 0.6 : 1)
    }
}

struct Tiempo: View {
    let e: DatosDescanso.ContentState
    let acabo: Bool
    var body: some View {
        if acabo { Text("00:00") }
        else { Text(timerInterval: min(e.inicio, e.fin)...e.fin, countsDown: true) }
    }
}

struct Tarjeta: View {
    let e: DatosDescanso.ContentState
    let acabo: Bool
    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(alignment: .center) {
                VStack(alignment: .leading, spacing: 2) {
                    Text(acabo ? "¡Listo, siguiente serie!" : "Descanso").font(.system(size: 13, weight: .medium)).foregroundStyle(acabo ? .green : azul)
                    Text(e.ejercicio).font(.system(size: 17, weight: .semibold)).lineLimit(1)
                    if !e.detalle.isEmpty { Text(e.detalle).font(.system(size: 14)).foregroundStyle(.secondary).lineLimit(1) }
                }
                Spacer(minLength: 8)
                Tiempo(e: e, acabo: acabo).font(.system(size: 34, weight: .semibold)).monospacedDigit()
                    .multilineTextAlignment(.trailing).frame(width: 104, alignment: .trailing)
            }
            if !acabo {
                ProgressView(timerInterval: min(e.inicio, e.fin)...e.fin, countsDown: true) { EmptyView() } currentValueLabel: { EmptyView() }.tint(azul)
            }
            HStack(spacing: 8) {
                Button(intent: AjustarDescanso(-15)) { Text("−15s") }.buttonStyle(Boton())
                Button(intent: AjustarDescanso(15)) { Text("+15s") }.buttonStyle(Boton())
                Button(intent: OmitirDescanso()) { Text(acabo ? "Quitar" : "Omitir") }.buttonStyle(Boton(lleno: true))
            }
        }
        .padding(16).foregroundStyle(.white)
    }
}

struct TarjetaDescanso: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: DatosDescanso.self) { c in
            Tarjeta(e: c.state, acabo: c.isStale || c.state.fin <= .now)
                .activityBackgroundTint(Color(white: 0.08)).activitySystemActionForegroundColor(.white)
        } dynamicIsland: { c in
            DynamicIsland {
                DynamicIslandExpandedRegion(.bottom) { Tarjeta(e: c.state, acabo: c.isStale) }
            } compactLeading: { Image(systemName: "timer").foregroundStyle(azul) }
            compactTrailing: { Tiempo(e: c.state, acabo: c.isStale).monospacedDigit().frame(width: 48) }
            minimal: { Image(systemName: "timer").foregroundStyle(azul) }
        }
    }
}

@main struct Tarjetas: WidgetBundle { var body: some Widget { TarjetaDescanso() } }
