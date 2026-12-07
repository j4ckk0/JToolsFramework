import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

/** What the business says of its state (GET api/status), in the page's language. */
export interface Status {
  summary: string;
}

/**
 * The page's only door to the server's business: one method per endpoint of the API (__APP_NAME__Api on the server);
 * the endpoints every program has — api/about, api/settings, api/quit — are @jtools/web's ProgramApiService. The page
 * decides nothing — it shows what these answer and sends what the user asks; a rule written here belongs in core.
 * The paths are relative to the page's base href, so the page works under any prefix the server is given.
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);

  status(): Observable<Status> {
    return this.http.get<Status>('api/status');
  }
}
