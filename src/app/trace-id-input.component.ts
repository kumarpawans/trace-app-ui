import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-trace-id-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="trace-id-input">
      <label for="traceId">Trace ID:</label>
      <input id="traceId" [(ngModel)]="traceId" placeholder="Enter Trace ID" />
      <button (click)="submitTraceId()">Submit</button>
    </div>
  `,
  styles: [`
    .trace-id-input { margin: 1rem 0; }
    input { margin-right: 0.5rem; }
  `]
})
export class TraceIdInputComponent {
  traceId = '';
  @Output() traceIdSubmitted = new EventEmitter<string>();

  submitTraceId() {
    this.traceIdSubmitted.emit(this.traceId);
  }
}
