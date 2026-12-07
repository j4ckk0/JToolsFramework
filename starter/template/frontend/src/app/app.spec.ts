import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

/** What api/texts sends in English: the keys the frame shows. */
const TEXTS = {
  language: 'en',
  texts: {
    'app.stopped': '{0} stopped',
    'app.unreachable': 'The server cannot be reached.',
    'app.restart': 'Start the program again, then reload this page.',
  },
};

describe('App', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => localStorage.removeItem('jtools.texts'));

  /** Answers the page's and the menu bar's api/about (the server's language), and the texts. */
  function answer(about: object): void {
    http.match('api/about').forEach((request) => request.flush(about));
    http.match('api/texts').forEach((request) => request.flush(TEXTS));
  }

  it('shows what the server says the application is', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    answer({ name: '__APP_NAME__', version: '1.2.3', language: 'en' });
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('header')?.textContent).toContain('__APP_NAME__');
    expect(page.querySelector('footer')?.textContent).toContain('1.2.3');
  });

  it('says so when the server cannot be reached', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    http.match('api/texts').forEach((request) => request.flush(TEXTS));
    http.match('api/about').forEach((request) => request.error(new ProgressEvent('error')));
    await fixture.whenStable();
    const error = (fixture.nativeElement as HTMLElement).querySelector('.error')?.textContent;
    expect(error).toContain('cannot be reached');
    expect(error).toContain('reload this page');
  });

  it('says the program has stopped once File ▸ Quit has stopped it', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    vi.spyOn(window, 'close').mockImplementation(() => undefined);
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    answer({ name: '__APP_NAME__', version: '1.2.3', language: 'en' });
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    [...page.querySelectorAll('button')].find((b) => b.textContent?.includes('Quit'))?.click();
    http.expectOne('api/quit').flush({ ok: true });
    fixture.detectChanges();
    expect(page.textContent).toContain('__APP_NAME__ stopped');
    vi.restoreAllMocks();
  });
});
