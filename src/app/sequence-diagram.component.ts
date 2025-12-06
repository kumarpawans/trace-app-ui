import { Component, Input } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-sequence-diagram',
  standalone: true,
  imports: [CommonModule, NgClass, JsonPipe],
  template: `
    <div class="sequence-diagram">
      <ng-container *ngIf="spans?.length; else noData">
        <div class="diagram-container">
          <ng-container *ngFor="let span of spans; let i = index">
            <div class="span-block" [ngClass]="span.caller">
              <div class="span-header" (click)="toggleDetails(i)" style="cursor:pointer;">
                <span class="method">{{ span.methodName }}</span>
                <span class="span-id">[{{ span.spanId }}]</span>
                <span *ngIf="span.parentSpanId" class="parent">← {{ span.parentSpanId }}</span>
                <span class="expand-icon">{{ expanded[i] ? '▼' : '▶' }}</span>
              </div>
              <div class="span-details">
                <span>Start: {{ span.startTime }}</span>
                <span *ngIf="span.endTime">End: {{ span.endTime }}</span>
                <span>Caller: <b>{{ span.caller }}</b></span>
              </div>
              <div *ngIf="expanded[i]" class="span-extra-details">
                <div><b>Span ID:</b> {{ span.spanId }}</div>
                <div><b>Parent Span ID:</b> {{ span.parentSpanId || 'None' }}</div>
                <div><b>Method Name:</b> {{ span.methodName }}</div>
                <div><b>Start Time:</b> {{ span.startTime }}</div>
                <div><b>End Time:</b> {{ span.endTime || 'Ongoing' }}</div>
                <div><b>Caller:</b> {{ span.caller }}</div>
                <div><b>Trace Info:</b> {{ span.trace | json }}</div>
              </div>
            </div>
          </ng-container>
        </div>
      </ng-container>
      <ng-template #noData>
        <div class="no-data">No spans to display.</div>
      </ng-template>
    </div>
  `,
  styles: [`
    .sequence-diagram { padding: 1rem; }
    .diagram-container { display: flex; flex-direction: row; gap: 2rem; align-items: flex-start; }
    .span-block { border-radius: 8px; padding: 1rem; min-width: 200px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); background: #fff; border: 2px solid #eee; position: relative; }
    .span-block.success { border-color: #4caf50; background: #e8f5e9; }
    .span-block.error { border-color: #f44336; background: #ffebee; }
    .span-header { font-weight: bold; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem; }
    .method { color: #3f51b5; }
    .span-id { color: #888; margin-left: 0.5rem; }
    .parent { color: #ff9800; margin-left: 1rem; }
    .expand-icon { margin-left: auto; font-size: 1.1em; color: #333; }
    .span-details { font-size: 0.95em; color: #555; display: flex; flex-direction: column; gap: 0.2rem; }
    .span-extra-details { margin-top: 0.5rem; background: #f5f5f5; border-radius: 6px; padding: 0.5rem; font-size: 0.95em; color: #222; box-shadow: 0 1px 4px rgba(0,0,0,0.04); }
    .no-data { color: #aaa; font-style: italic; }
  `]
})
export class SequenceDiagramComponent {
  @Input() spans: any[] = [];
  expanded: boolean[] = [];

  toggleDetails(index: number) {
    this.expanded[index] = !this.expanded[index];
  }
}
