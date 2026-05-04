export class MedicationContext {
  constructor(medication, initialState, onStateChange) {
    this.medication = medication;
    this._state = initialState;
    this._logs = [];
    this._onStateChange = onStateChange;
  }
  get state() { return this._state; }
  get logs() { return this._logs; }
  log(msg) {
    const entry = { msg, time: new Date().toLocaleTimeString("es-MX") };
    this._logs = [entry, ...this._logs].slice(0, 20);
  }
  request() {
    const newState = this._state.handle(this);
    this._state = newState;
    if (this._onStateChange) this._onStateChange(this);
  }
  transitionTo(StateCls) {
    this.log(` [${this.medication}] Transición manual → ${new StateCls().name}`);
    this._state = new StateCls();
    if (this._onStateChange) this._onStateChange(this);
  }
}