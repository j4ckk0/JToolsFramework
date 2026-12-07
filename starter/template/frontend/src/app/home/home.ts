import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TextPipe } from '@jtools/web';
import { map } from 'rxjs';
import { ApiService } from '../api.service';

/** The first view of the page; the application's views join it in app.routes.ts. */
@Component({
  selector: 'app-home',
  imports: [TextPipe],
  template: `
    <h2>{{ 'home.title' | t }}</h2>
    <p>{{ summary() || ('home.view' | t: '__APP_NAME__') }}</p>
  `,
})
export class Home {
  readonly summary = toSignal(inject(ApiService).status().pipe(map((status) => status.summary)));
}
