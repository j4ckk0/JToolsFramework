import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TextPipe, TextsService } from './texts.service';

const FRENCH = {
  language: 'fr',
  texts: {
    'home.title': 'Bienvenue',
    'books.added': '« {0} » ajouté à {1}',
    'books.count.one': '{0} livre',
    'books.count.other': '{0} livres',
  },
};

/** A page showing two of its texts through the pipe. */
@Component({
  imports: [TextPipe],
  template: `<h1>{{ 'home.title' | t }}</h1>
    <p>{{ 'books.added' | t: 'Candide' : 'la bibliothèque' }}</p>`,
})
class Page {}

describe('TextsService', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [Page],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem('jtools.texts');
  });

  it('shows the texts the server sends, their arguments in place, a missing key as itself', () => {
    const texts = TestBed.inject(TextsService);
    http.expectOne('api/texts').flush(FRENCH);
    expect(texts.language()).toBe('fr');
    expect(texts.t('books.added', 'Candide', 'la bibliothèque')).toBe('« Candide » ajouté à la bibliothèque');
    expect(texts.t('no.such.key')).toBe('no.such.key');
  });

  it("counts by the language's rule, as the server does", () => {
    const texts = TestBed.inject(TextsService);
    http.expectOne('api/texts').flush(FRENCH);
    expect(texts.tn('books.count', 0)).toBe('0 livre');
    expect(texts.tn('books.count', 1)).toBe('1 livre');
    expect(texts.tn('books.count', 2)).toBe('2 livres');
  });

  it('says the last texts it had while the server does not answer', () => {
    localStorage.setItem('jtools.texts', JSON.stringify(FRENCH));
    const texts = TestBed.inject(TextsService);
    expect(texts.t('home.title')).toBe('Bienvenue');
    http.expectOne('api/texts').error(new ProgressEvent('error'));
    expect(texts.t('home.title')).toBe('Bienvenue');
    expect(texts.loaded()).toBe(true);
  });

  it('fills a template once the texts have come, and again when they change', async () => {
    const fixture = TestBed.createComponent(Page);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toBe('home.title');
    http.expectOne('api/texts').flush(FRENCH);
    fixture.detectChanges();
    expect(page.querySelector('h1')?.textContent).toBe('Bienvenue');
    expect(page.querySelector('p')?.textContent).toBe('« Candide » ajouté à la bibliothèque');
    TestBed.inject(TextsService).load();
    http.expectOne('api/texts').flush({ language: 'en', texts: { 'home.title': 'Welcome' } });
    fixture.detectChanges();
    expect(page.querySelector('h1')?.textContent).toBe('Welcome');
  });
});
