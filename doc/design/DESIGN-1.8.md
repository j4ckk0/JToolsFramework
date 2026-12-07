# JToolsFramework 1.8 — the program's languages

## 1. The need

The server spoke English and French — `--lang`, `Accept-Language`, `Catalogue` and `Texts` — but a page had no way to
get the program's texts: each project wrote its page's words in its TypeScript, in one language, and nothing let the
user choose one. The rule that texts people read are i18n keys stopped at the page.

## 2. What changes

- **`GET /api/texts`** (`WebApp`): the catalogue's every text in the page's language, `{"language", "texts"}`; none
  for a program without a catalogue. `Texts.all()` gives them.
- **The language a person chose**: Settings ▸ Language, kept by the server with the port and the automatic stop
  (`UserSettings.language()`, `/api/settings`'s `language` — `""` for the browser's — and `languages`, the
  catalogue's). A page's language is that choice, else its browser's (`Accept-Language`), among the catalogue's
  (`WebServer.languageChoice`, read by `Exchange.language()`); the run's — its console — is `--lang`, else the choice,
  else the machine's. `/api/about`'s `language` is now the page's.
- **`TextsService` and the `t` pipe** (`@jtools/web`): the page asks the server for its texts and shows them by key,
  `{0}` replaced and a missing key shown as itself, as the server's `Texts`; `tn` for a count. A change of language
  reloads them, and every template that shows one follows. The last texts are kept in the browser, so that a page
  whose server has gone still says so in words.
- **Settings ▸ Language** (`MenuBar`), for a program whose catalogue has two languages or more and which gives the
  bar no `language` of its own: « The browser's », then each language by its own name (« English », « Français »).
- **The starter** speaks English and French: its texts in `api/src/main/resources/…/api/texts.properties` and
  `texts_fr.properties`, `Api.TEXTS` given to `WebApp.catalogue`; its core answers a fact (`Status(ready)`), the api
  module says it in the page's language; its page shows `{{ 'key' | t }}`.

## 3. The choices

- **The texts live on the server, in the api module.** The page decides nothing, and says nothing of its own: one
  catalogue for the page, the refusals and the console, in the module that translates. Core stays free of any
  language: it answers facts, which the api module puts into words.
- **The choice is the server's setting**, not the browser's: it is the program's language, for every page, its
  refusals and its console, kept from one run to the next. Without a choice, each browser's language.
- **One request at start** (`/api/texts`), and a pipe that reads a signal: no build per language, no text in the
  bundle. The pipe is impure, so that a template follows the texts as they come.
- **The bar's own texts stay in TypeScript** (`menuBarTexts`, 1.7.2): it shows them before any program's catalogue
  has come, and every program has them.

## 4. What changes for a project

None until it gives `WebApp.catalogue`: then its pages may show its texts (`TextPipe`, `TextsService`), and with two
languages Settings ▸ Language appears. A project made before 1.8 moves its page's words into its api module's
catalogue when it wants them translated. 1.8.0 includes 1.7.2, which was never published (DESIGN-1.7.md, sections 5 to 7).
