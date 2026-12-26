import {ChangeDetectionStrategy, Component, HostListener, OnInit, signal} from '@angular/core';
import { RouterLink } from '@angular/router';
import {AuthService} from '../../services/auth.service';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import {Language, TranslationService} from '../../services/translation.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, CommonModule, TranslateModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements OnInit {

  isLoggedIn = signal(false);
  isAdmin = signal(false);

  isMenuOpen = signal(false);
  openMobileSubmenu = signal<string | null>(null);
  isLangMenuOpen = signal(false);

  constructor(private authService: AuthService,
              public translationService: TranslationService
  ) {
  }

  ngOnInit(): void {
    this.authService.isLoggedIn().subscribe(status => {
      this.isLoggedIn.set(status);
    });
    this.authService.isAdmin().subscribe(admin => {
      this.isAdmin.set(admin);
    });
  }

  navItems = [
    {
      nameKey: 'NAV.ABOUT',
      path: '/about/about-us',
      children: [
        { nameKey: 'NAV.ABOUT_US', path: '/about/about-us' },
        { nameKey: 'NAV.CHURCH_STAFF', path: '/about/church-staff' },
        { nameKey: 'NAV.OUR_PASTOR', path: '/about/our-pastor' },
        { nameKey: 'NAV.FAITH_STATEMENT', path: '/about/faith-statement' },
        { nameKey: 'NAV.OUR_MISSION', path: '/about/our-mission' },
        { nameKey: 'NAV.HISTORY', path: '/about/history' },
        { nameKey: 'NAV.GALLERY', path: '/about/gallery' },
        { nameKey: 'NAV.MANAGE_SERVICE_IMAGES', path: '/admin/service-images', requiresAuth: true },
        { nameKey: 'NAV.LOCATION', path: '/about/location' },

      ]
    },
    {
      nameKey: 'NAV.EVENTS',
      path: '/events/upcoming-events',
      children: [
        {nameKey: 'NAV.ADD_NEW_EVENTS', path: '/events/add-events', requiresAuth: true},
        {nameKey: 'NAV.UPCOMING_EVENTS', path: '/events/upcoming-events'},
        {nameKey: 'NAV.SUNDAY_SERVICE', path: '/events/sunday-service'},
        {nameKey: 'NAV.HOLY_COMMUNION', path: '/events/holy-communion'},
        {nameKey: 'NAV.BAPTISM_SERVICE', path: '/events/baptism'},
        {nameKey: 'NAV.CHILD_DEDICATION', path: '/events/child-dedication'},
        {nameKey: 'NAV.PRAYER_OIL_ANOINTING', path: '/events/prayer-oil'},
      ]
    },
    {nameKey: 'NAV.IMPACT', path: '/impact'},
    {nameKey: 'NAV.GIVE', path: '/give'},
    {
      nameKey: 'NAV.CONNECT',
      path: '/connect/small-groups',
      children: [
        {nameKey: 'NAV.NEW_HERE', path: '/connect/new-here'},
        {nameKey: 'NAV.SMALL_GROUPS', path: '/connect/small-groups'},
        {nameKey: 'NAV.VOLUNTEER', path: '/connect/volunteer'},
        {nameKey: 'NAV.MINISTRIES', path: '/connect/ministries'},
        {nameKey: 'NAV.EVANGELISM_AND_OUTREACH', path: '/connect/evangelism-and-outreach'},
        {nameKey: 'NAV.ADD_NEW_CHURCH_MEMBER', path: '/connect/add-church-member', requiresAuth: true},
        {nameKey: 'NAV.CHURCH_MEMBER_LIST', path: '/connect/church-member-list', requiresAuth: true},
        {nameKey: 'NAV.CHURCH_MEMBERSHIP', path: '/connect/church-membership'},

      ]
    },
    {
      nameKey: 'NAV.CARE',
      path: '/care/counselling',
      children: [
        {nameKey: 'NAV.COUNSELLING', path: '/care/counselling'},
        {nameKey: 'NAV.HOSPITAL_VISITATION', path: '/care/hospital-visitation'},
        {nameKey: 'NAV.MEMORIAL_SERVICE', path: '/care/memorial-service'},
      ]
    },
    {
      nameKey: 'NAV.TRAINING',
      path: '/training/music-class',
      children: [
        {nameKey: 'NAV.ALPHA_COURSE', path: '/training/alpha-course'},
        {nameKey: 'NAV.MUSIC_TRAINING', path: '/training/music-class'},
        {nameKey: 'NAV.EVANGELISM_TRAINING', path: '/training/evangelism-training'},
        {nameKey: 'NAV.LEADERSHIP_DEVELOPMENT', path: '/training/leadership-development'},
        {nameKey: 'NAV.PRAYER_AND_INTERCESSION', path: '/training/prayer-training'},
        {nameKey: 'NAV.MARRIAGE_PREPARATION_COURSE', path: '/training/marriage-preparation'},


      ]
    },
    {nameKey: 'NAV.CONTACT_US', path: '/contact'},

  ];

  get currentLang(): Language {
    return this.translationService.currentLang();
  }

  get languages() {
    return this.translationService.languages;
  }

  toggleMenu(): void {
    this.isMenuOpen.update(open => {
      if (!open) {
        this.openMobileSubmenu.set(null);
      }
      return !open;
    });
  }

  toggleMobileSubmenu(itemName: string): void {
    this.openMobileSubmenu.update(current => current === itemName ? null : itemName);
  }

  isAllowed(child: any): boolean {
    if (child.requiresAdmin && !this.isAdmin()) {
      return false;
    }
    return !child.requiresAuth || this.isLoggedIn();
  }

  toggleLangMenu(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.isLangMenuOpen.update(open => !open);
  }

  selectLanguage(lang: Language, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.translationService.switchLanguage(lang);
    this.isLangMenuOpen.set(false);
  }

  @HostListener('document:click')
  closeLangMenu(): void {
    if (this.isLangMenuOpen()) {
      this.isLangMenuOpen.set(false);
    }
  }

  logout() {
    this.authService.logout();
  }


}
