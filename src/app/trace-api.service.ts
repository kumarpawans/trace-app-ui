import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TraceApiService {
  private readonly apiUrl = 'http://localhost:4317/api/log/spans-by-trace';

  constructor(private http: HttpClient) {}

  getSpansByTraceId(traceId: string): Observable<any> {
    return this.http.post<any>(this.apiUrl, { traceId });
  }
}
