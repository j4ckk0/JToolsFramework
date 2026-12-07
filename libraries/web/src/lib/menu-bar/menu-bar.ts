import {
  Component,
  HostListener,
  Injector,
  OnInit,
  ViewEncapsulation,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { apiErrorMessage } from '../api-error';
import { PagePresenceService } from '../page-presence.service';
import {
  PORT_RANGE,
  ProgramAbout,
  ProgramApiService,
  ProgramSettings,
} from '../program-api.service';
import { TextsService } from '../texts.service';
import { ThemeService } from '../theme.service';
import { Menu, MenuBarState } from './menu';
import { menuBarTexts } from './menu-bar-texts';

/** The dialogs the menus open. */
type Dialog = 'about' | 'runtime' | 'port';

/**
 * The page's top bar: the menus every program has, over the endpoints WebApp answers — File ▸ Quit, Settings (the dark
 * theme, the server's automatic stop, its port), Logs, Help (the embedded Java runtime, About) —, the program's own
 * menus between File and Settings, its name at the right, and a line under it saying how the last action went. It
 * speaks English and French (menuBarTexts): the language a program gives it, else the page's as the server says it
 * (api/about). A program whose texts are in two languages or more (WebApp.catalogue) gets Settings ▸ Language: the
 * browser's, or one of them, kept by the server; its texts (TextsService) and the bar follow at once.
 *
 *   <jtools-menu-bar name="Bookshelf" language="fr" (stopped)="stopped.set(true)">
 *     <button fileItems type="button" (click)="open()">Open…</button>      ← File's own entries, above Quit
 *     <jtools-menu label="Books"> … </jtools-menu>                          ← the program's menus
 *     <button settingsItems type="button" (click)="prefs()">Shelves…</button> ← Settings' own entries, above its own
 *     <p about>What Bookshelf is for.</p>                                   ← About's own text
 *     <button helpItems type="button" (click)="guide()">Guide…</button>    ← Help's own entries
 *   </jtools-menu-bar>
 */
@Component({
  selector: 'jtools-menu-bar',
  imports: [Menu],
  providers: [MenuBarState],
  templateUrl: './menu-bar.html',
  styleUrl: './menu-bar.css',
  // its styles reach the entries a program gives (projected, so outside its view); every rule is scoped to jtools-menu-bar
  encapsulation: ViewEncapsulation.None,
})
export class MenuBar implements OnInit {
  /** The program's name: at the right of the bar, and in its menus' and dialogs' texts. */
  readonly name = input.required<string>();
  /**
   * The language of its texts — « en », « fr » —: a program whose page speaks one language gives it; without it, the
   * server's (its --lang, else the machine's), as api/about says; English for one it does not speak.
   */
  readonly language = input<string>();
  /** Emitted once the server has stopped on File ▸ Quit: the page has nothing left to show. */
  readonly stopped = output<void>();

  protected readonly theme = inject(ThemeService);
  protected readonly portRange = PORT_RANGE;
  protected readonly dialog = signal<Dialog | null>(null);
  protected readonly settings = signal<ProgramSettings | undefined>(undefined);
  protected readonly about = signal<ProgramAbout | undefined>(undefined);
  /** The line under the bar: the last action's outcome, an error unless info. */
  protected readonly message = signal<{ text: string; info: boolean } | null>(null);
  /** What the port dialog's field holds. */
  protected readonly portText = signal('');
  /** The major version of the server's Java runtime ('25' of '25.0.5'), when known. */
  protected readonly javaMajor = computed(() => this.about()?.javaVersion?.match(/^\d+/)?.[0]);
  /** The languages to choose among in Settings: the program's, unless it gives the bar a language of its own. */
  protected readonly languages = computed(() => (this.language() ? [] : (this.settings()?.languages ?? [])));
  /** What it says, in its language. */
  protected readonly t = computed(() => menuBarTexts(this.language() ?? this.about()?.language));

  private readonly state = inject(MenuBarState);
  private readonly api = inject(ProgramApiService);
  private readonly presence = inject(PagePresenceService);
  // TextsService is asked for only when the language changes: a program that shows none of its texts never loads them
  private readonly injector = inject(Injector);

  constructor() {
    this.api.settings().subscribe({
      next: (settings) => this.settings.set(settings),
      error: () => {
        /* server unreachable: the menu shows the defaults */
      },
    });
  }

  /** The server's language, asked only of a program that gives none (inputs are known from here on). */
  ngOnInit(): void {
    if (!this.language()) this.loadAbout();
  }

  /** A click anywhere closes the menus, an entry's included. */
  @HostListener('document:click')
  protected closeMenus(): void {
    this.state.close();
  }

  @HostListener('document:keydown.escape')
  protected escape(): void {
    this.state.close();
    this.dialog.set(null);
  }

  protected closeDialog(): void {
    this.dialog.set(null);
  }

  /** A click on the dimmed backdrop, not on the dialog itself, closes it. */
  protected backdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closeDialog();
  }

  // ---- File

  /** File ▸ Quit: once confirmed, stops the server; the page then has nothing to show. */
  protected quit(): void {
    if (!confirm(this.t().quitConfirm(this.name()))) return;
    this.presence.stop();
    this.api.quit().subscribe({
      next: () => {
        this.stopped.emit();
        window.close();
      },
      error: (error) => {
        this.presence.start();
        this.say(this.t().cannotQuit(apiErrorMessage(error, this.t().unreachable)));
      },
    });
  }

  // ---- Settings

  protected autoStop(): boolean {
    return this.settings()?.autoStop !== false;
  }

  /** Settings ▸ Automatic stop: flipped on the server, which keeps it. */
  protected toggleAutoStop(): void {
    this.api.saveSettings({ autoStop: !this.autoStop() }).subscribe({
      next: (settings) => {
        this.settings.set(settings);
        this.say(
          settings.autoStop ? this.t().autoStopOn : this.t().autoStopOff(this.name()),
          true,
        );
      },
      error: (error) => this.say(apiErrorMessage(error, this.t().unreachable)),
    });
  }

  /** Settings ▸ Language: '' for the browser's; the server keeps it, the program's texts and the bar follow. */
  protected chooseLanguage(code: string): void {
    this.api.saveSettings({ language: code }).subscribe({
      next: (settings) => {
        this.settings.set(settings);
        // the service asks for the texts as it is made; one made before asks again
        const texts = this.injector.get(TextsService);
        if (texts.loaded()) texts.load();
        this.loadAbout();
      },
      error: (error) => this.say(apiErrorMessage(error, this.t().unreachable)),
    });
  }

  /** A language's name in that language (« Français », « English »), as a list of languages shows it. */
  protected languageName(code: string): string {
    let name = code;
    try {
      name = new Intl.DisplayNames([code], { type: 'language' }).of(code) ?? code;
    } catch {
      /* a code the browser does not know: shown as it is */
    }
    return name.charAt(0).toLocaleUpperCase(code) + name.slice(1);
  }

  /** Settings ▸ Server port…: the port of the next start; the field left empty, the default. */
  protected showPortDialog(): void {
    const port = this.settings()?.port;
    this.portText.set(port ? String(port) : '');
    this.dialog.set('port');
  }

  protected savePort(): void {
    const text = this.portText().trim();
    let chosen: number = PORT_RANGE.UNSET;
    if (text) {
      chosen = Number(text);
      if (!Number.isInteger(chosen) || chosen < PORT_RANGE.MIN || chosen > PORT_RANGE.MAX) {
        this.say(this.t().portOutOfRange(PORT_RANGE.MIN, PORT_RANGE.MAX));
        return;
      }
    }
    this.api.saveSettings({ port: chosen }).subscribe({
      next: (settings) => {
        this.settings.set(settings);
        this.dialog.set(null);
        this.say(
          settings.port
            ? this.t().portSet(settings.port, this.name())
            : this.t().portReset(settings.defaultPort, this.name()),
          true,
        );
      },
      error: (error) => this.say(apiErrorMessage(error, this.t().unreachable)),
    });
  }

  // ---- Logs

  /** Logs ▸ Open the log: in the system's text viewer, by the server — which refuses a page of another computer. */
  protected openLog(): void {
    this.api.openLog().subscribe({
      next: (answer) => this.say(this.t().logOpened(answer.file), true),
      error: (error) => this.say(apiErrorMessage(error, this.t().unreachable)),
    });
  }

  // ---- Help

  protected showRuntime(): void {
    this.loadAbout();
    this.dialog.set('runtime');
  }

  protected showAbout(): void {
    this.loadAbout();
    this.dialog.set('about');
  }

  // ----

  protected clearMessage(): void {
    this.message.set(null);
  }

  /** The server's name, version, runtime and log file, asked afresh each time a menu or dialog shows them. */
  protected loadAbout(): void {
    this.api.about().subscribe({
      next: (about) => this.about.set(about),
      error: () => {
        /* server unreachable: the dialogs show ? */
      },
    });
  }

  private say(text: string, info = false): void {
    this.message.set({ text, info });
  }
}
