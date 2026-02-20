import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  isMenuOpen = signal(false);
  openMobileSubmenu = signal<string | null>(null);

  navItems = [
    {
      name: 'About',
      path: '/about/about-us',
      children: [
        { name: 'About Us', path: '/about/about-us' },
        { name: 'Our Pastor', path: '/about/our-pastor' },
        { name: 'Faith Statement', path: '/about/faith-statement' },
        { name: 'Our Mission', path: '/about/our-mission' },
        { name: 'History', path: '/about/history' },
        { name: 'Church Staff', path: '/about/church-staff' },
        { name: 'Gallery', path: '/about/gallery' },
      ]
    },
    {
      name: 'Events',
      path: '/events/upcoming-events',
      children: [
        { name: 'Upcoming Events', path: '/events/upcoming-events' },
        { name: 'Sunday Service', path: '/events/sunday-service' },
        { name: 'Holy Communion', path: '/events/holy-communion' },
        { name: 'Baptism Service', path: '/events/baptism' },
        { name: 'Child Dedication', path: '/events/child-dedication' },
        { name: 'Prayer Oil Anointing', path: '/events/prayer-oil' },
      ]
    },
    { name: 'Impact', path: '/impact' },
    { name: 'Give', path: '/give' },
    {
      name: 'Connect',
      path: '/connect',
      children: [
        { name: 'Connect', path: '/connect' },
        { name: 'Bible Studies', path: '/connect/bible-studies' },
        { name: 'Ministries', path: '/connect/ministries' },
        { name: 'Prayer Meeting', path: '/connect/prayer' },
        { name: 'Service Teams', path: '/connect/teams' },
        { name: 'Upcoming Church Dates', path: '/events' },
      ]
    },
    { name: 'Contact Us', path: '/contact' },

  ];

  toggleMenu(): void {
    this.isMenuOpen.update(open => {
      if (!open) {
        // Reset submenu when opening main menu
        this.openMobileSubmenu.set(null);
      }
      return !open;
    });
  }

  toggleMobileSubmenu(itemName: string): void {
    this.openMobileSubmenu.update(current => current === itemName ? null : itemName);
  }
}
