import { Observer } from "./Observer";

export class Subject {
  private observers: Observer[] = [];

  // Attach an observer to the subject
  attach(observer: Observer): void {
    this.observers.push(observer);
  }

  // Detach an observer from the subject
  detach(observer: Observer): void {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  // Notify all observers of a change
  notify(): void {
    for (const observer of this.observers) {
      observer.update(this);
    }
  }
}
