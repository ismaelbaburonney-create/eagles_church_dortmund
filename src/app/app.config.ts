import {ApplicationConfig, importProvidersFrom, provideZoneChangeDetection} from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import {HttpClient, provideHttpClient} from '@angular/common/http';
import {TranslateLoader, TranslateModule} from '@ngx-translate/core';
import {TranslateHttpLoader} from '@ngx-translate/http-loader';
import { provideNativeDateAdapter } from '@angular/material/core';
import {APP_ROUTES} from './app.routes';
import {provideAnimations} from '@angular/platform-browser/animations'; // ✅ ADD THIS


export function HttpLoaderFactory(http: HttpClient) {

  // public folder i18n
  //return new TranslateHttpLoader(http, 'i18n/', '.json');
  // assets folder i18n
  // @ts-ignore
  return new TranslateHttpLoader(http, '../../../i18n/', '.json');

}
export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(),
    provideAnimations(),
    provideNativeDateAdapter(),
    importProvidersFrom(  TranslateModule.forRoot({
      fallbackLang: 'en',
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    })),
    provideRouter(APP_ROUTES,  withInMemoryScrolling({
      anchorScrolling: 'enabled',
      scrollPositionRestoration: 'enabled'
    }))]
};

