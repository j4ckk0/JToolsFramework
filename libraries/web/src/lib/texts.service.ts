import { Injectable, Pipe, PipeTransform, inject, signal } from '@angular/core';
import { ProgramApiService, ProgramTexts } from './program-api.service';

/** Where the last texts are kept: storage is per origin, and each program has its own port. */
const STORAGE_KEY = 'jtools.texts';

/**
 * The program's texts on the page, as the server sends them (api/texts): the page holds no text of its own in any
 * language, it shows the catalogue's (WebApp.catalogue), in the language the server chose — the user's choice in
 * Settings ▸ Language, else the browser's. `t` mirrors the server's Texts: `{0}`, `{1}`… replaced as they are, a key
 * it does not have shown as itself; `tn` picks `key.one` or `key.other` by the language's rule. Reading a text reads
 * a signal, so a template showing it follows a change of language. The last texts are kept in this browser, so that a
 * page whose server has gone can still say so in words.
 */
@Injectable({ providedIn: 'root' })
export class TextsService {
  private readonly api = inject(ProgramApiService);
  private readonly entries = signal<Record<string, string>>({});

  /** The language the texts are in (« en », « fr »); empty until they have come. */
  readonly language = signal('');
  /** Set once the texts have come — or the server could not send them. */
  readonly loaded = signal(false);

  constructor() {
    try {
      const kept = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as ProgramTexts | null;
      if (kept) this.show(kept);
    } catch {
      /* no storage, or nothing usable in it: the texts come from the server */
    }
    this.load();
  }

  /** Asks the server for the texts afresh: after a change of language. */
  load(): void {
    this.api.texts().subscribe({
      next: (answer) => {
        this.show(answer);
        this.loaded.set(true);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(answer));
        } catch {
          /* no storage: nothing kept */
        }
      },
      error: () => this.loaded.set(true), // no server: the texts kept from before, else the keys
    });
  }

  private show(texts: ProgramTexts): void {
    this.entries.set(texts.texts);
    this.language.set(texts.language);
  }

  /** The text of a key, its `{0}`, `{1}`… replaced by the arguments; the key itself when there is none. */
  t(key: string, ...args: unknown[]): string {
    let text = this.entries()[key];
    if (text === undefined) return key;
    args.forEach((arg, i) => (text = text.split(`{${i}}`).join(String(arg))));
    return text;
  }

  /** The text of a count: `key.one` or `key.other` by the language's rule (French says one for 0 and 1). */
  tn(key: string, n: number, ...args: unknown[]): string {
    const one = ['fr', 'pt'].includes(this.language()) ? n === 0 || n === 1 : n === 1;
    return this.t(key + (one ? '.one' : '.other'), n, ...args);
  }
}

/**
 * A program's text in a template: `{{ 'home.title' | t }}`, `{{ 'books.added' | t: book.title }}`. Impure, so that it
 * follows the texts as they come and as the language changes.
 */
@Pipe({ name: 't', pure: false })
export class TextPipe implements PipeTransform {
  private readonly texts = inject(TextsService);

  transform(key: string, ...args: unknown[]): string {
    return this.texts.t(key, ...args);
  }
}
