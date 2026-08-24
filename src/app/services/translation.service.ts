import { Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export type Language = 'en' | 'de';

export interface LanguageOption {
  code: Language;
  name: string;
}

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private static readonly STORAGE_KEY = 'app_language';

  readonly languages: LanguageOption[] = [
    { code: 'en', name: 'English' },
    { code: 'de', name: 'Deutsch' }
  ];

  currentLang = signal<Language>('en');

  constructor(private translate: TranslateService) {
    const saved = localStorage.getItem(TranslationService.STORAGE_KEY) as Language | null;
    const browserLang = this.translate.getBrowserLang() as Language | undefined;
    const initial: Language =
      saved === 'en' || saved === 'de'
        ? saved
        : browserLang === 'de'
          ? 'de'
          : 'en';
    this.translate.addLangs(['en', 'de']);
    this.translate.setDefaultLang('en');
    this.use(initial);
  }

  use(lang: Language): void {
    this.translate.use(lang);
    localStorage.setItem(TranslationService.STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    this.currentLang.set(lang);
  }

  switchLanguage(lang: Language): void {
    if (lang !== this.currentLang()) {
      this.use(lang);
    }
  }
}
