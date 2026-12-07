/*
 * @jtools/web: the page's side of JToolsFramework — what a page needs to be the view of an org.jtools server. A project
 * gets these files unpacked into frontend/target/jtools-web by its build (jtools-parent, profile jtools-frontend) and
 * imports them as '@jtools/web' (tsconfig.json: "paths").
 */
export { apiErrorMessage } from './api-error';
export { Menu, MenuBarState } from './menu-bar/menu';
export { MenuBar } from './menu-bar/menu-bar';
export { MENU_BAR_LANGUAGES, menuBarTexts } from './menu-bar/menu-bar-texts';
export type { MenuBarTexts } from './menu-bar/menu-bar-texts';
export { PagePresenceService } from './page-presence.service';
export { PORT_RANGE, ProgramApiService } from './program-api.service';
export type { ProgramAbout, ProgramSettings, ProgramTexts } from './program-api.service';
export { TextPipe, TextsService } from './texts.service';
export { provideJTools } from './provide-jtools';
export { ThemeService } from './theme.service';
export type { Theme } from './theme.service';
