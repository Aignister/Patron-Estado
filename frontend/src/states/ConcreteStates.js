import { MedicationState } from "./MedicationState";

export class PendingState extends MedicationState {
  constructor() {
    super(
      "Pendiente",
      { accent: "#f59e0b" },
      "Clock",
      "Medicamento programado, para ser administrado",
      ["Administrado", "Omitido"]
    );
  }
  handle(context) {
    context.log(`[${context.medication}] Pendiente → listo para ser administrado`);
    return new ActiveState();
  }
}

export class ActiveState extends MedicationState {
  constructor() {
    super(
      "Administrado",
      { accent: "#0d9488" },
      "CheckCircle2",
      "Medicamento administrado correctamente",
      ["Verificado", "Reaccion Adversa"]
    );
  }
  handle(context) {
    context.log(`[${context.medication}] Administrado → verificando efectividad`);
    return new VerifiedState();
  }
}

export class VerifiedState extends MedicationState {
  constructor() {
    super(
      "Verificado",
      { accent: "#3b82f6" },
      "Activity",
      "Efectividad confirmada",
      ["Pendiente", "Completado"]
    );
  }
  handle(context) {
    context.log(`[${context.medication}] Verificado → ciclo completado`);
    return new PendingState();
  }
}

export class AdverseState extends MedicationState {
  constructor() {
    super(
      "Reaccion Adversa",
      { accent: "#ef4444" },
      "AlertTriangle",
      "Reaccion Adversa detectada",
      ["Suspendido", "Pendiente"]
    );
  }
  handle(context) {
    context.log(`[${context.medication}] Reaccion Adversa → suspendiendo tratamiento`);
    return new SuspendedState();
  }
}

export class SuspendedState extends MedicationState {
  constructor() {
    super(
      "Suspendido",
      { accent: "#94a3b8" },
      "XCircle",
      "Tratamiento suspendido",
      ["Pendiente"]
    );
  }
  handle(context) {
    context.log(`[${context.medication}] Suspendido → reevaluacion medica`);
    return new PendingState();
  }
}

export class SkippedState extends MedicationState {
  constructor() {
    super(
      "Omitido",
      { accent: "#8b5cf6" },
      "RefreshCw",
      "Dosis omitida. Sistema reprogramando",
      ["Pendiente"]
    );
  }
  handle(context) {
    context.log(`[${context.medication}] Omitido → reprogramando dosis`);
    return new PendingState();
  }
}