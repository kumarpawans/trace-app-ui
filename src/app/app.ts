import { Component, signal } from '@angular/core';
import { TraceIdInputComponent } from './trace-id-input.component';
import { RouterOutlet } from '@angular/router';
import { TraceApiService } from './trace-api.service';
import { SequenceDiagramComponent } from './sequence-diagram.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TraceIdInputComponent, SequenceDiagramComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-sequence-diagram');
  spans: any = null;

  constructor(private traceApi: TraceApiService) {}

  onTraceIdSubmitted(traceId: string) {
    this.traceApi.getSpansByTraceId(traceId).subscribe({
      next: (data) => {
        this.spans = data;
        // TODO: Pass data to sequence diagram visualization
      },
      error: (err) => {
        console.error('API error:', err);
      }
    });
  }
}
