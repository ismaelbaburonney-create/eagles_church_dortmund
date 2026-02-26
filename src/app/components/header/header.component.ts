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
        { name: 'Church Staff', path: '/about/church-staff' },
        { name: 'Our Pastor', path: '/about/our-pastor' },
        { name: 'Faith Statement', path: '/about/faith-statement' },
        { name: 'Our Mission', path: '/about/our-mission' },
        { name: 'History', path: '/about/history' },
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
        { name: 'Small Groups', path: '/connect/small-groups' },
        { name: 'Volunteer', path: '/connect/volunteer' },
        { name: 'Ministries', path: '/connect/ministries' },
        { name: 'Evangelism and Outreach', path: '/connect/evangelism-and-outreach' },
      ]
    },
    {
      name: 'Care',
      path: '/care',
      children: [
        { name: 'Counselling', path: '/care/counselling' },
        { name: 'Grief Support', path: '/care/grief-support' },
        { name: 'Hospital Visitation', path: '/care/hospital-visitation' },
        { name: 'Memorial Service', path: '/care/memorial-service' },
        { name: 'Mental Health', path: '/care/mental-health' },
      ]
    },
    {
      name: 'Training',
      path: '/training',
      children: [
        { name: 'Water Baptism Class', path: '/training/water-baptism-class' },
        { name: 'Music Training', path: '/training/music-training' },
        { name: 'Leadership Development', path: '/training/leadership-development' },
        { name: 'Marriage Preparation Course', path: '/training/marriage-preparation-course' },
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
