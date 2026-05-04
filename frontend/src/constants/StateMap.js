import { Clock, CheckCircle2, Activity, AlertTriangle, XCircle, RefreshCw } from "lucide-react";
import { PendingState, ActiveState, VerifiedState, AdverseState, SuspendedState, SkippedState, CompletedState, } from "../states/concreteStates";

export const ICON_MAP = { Clock, CheckCircle2, Activity, AlertTriangle, XCircle, RefreshCw };

export const STATE_CLASS_MAP = {
  Pendiente: PendingState,
  Administrado: ActiveState,
  Verificado: VerifiedState,
  "Reaccion Adversa": AdverseState,
  Suspendido: SuspendedState,
  Omitido: SkippedState,
  Completado: CompletedState,
};