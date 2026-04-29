export class MedicationState {
  constructor(name, color, icon, description, nextStates) {
    this.name = name;
    this.color = color;
    this.icon = icon;
    this.description = description;
    this.nextStates = nextStates;
  }
  handle(context) {
    throw new Error("handle() debe ser implementado por el estado concreto");
  }
  getLabel() { return this.name; }
}