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
        {name: 'Add New Events',path: '/events/add-events'},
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
      path: '/connect/small-groups',
      children: [
        {name:'New Here', path:'/connect/new-here'},
        { name: 'Small Groups', path: '/connect/small-groups' },
        { name: 'Volunteer', path: '/connect/volunteer' },
        { name: 'Ministries', path: '/connect/ministries' },
        { name: 'Evangelism and Outreach', path: '/connect/evangelism-and-outreach' },
      ]
    },
    {
      name: 'Care',
      path: '/care/counselling',
      children: [
        { name: 'Counselling', path: '/care/counselling' },
        { name: 'Hospital Visitation', path: '/care/hospital-visitation' },
        { name: 'Memorial Service', path: '/care/memorial-service' },
      ]
    },
    {
      name: 'Training',
      path: '/training/music-class',
      children: [
        { name: 'Alpha Course', path: '/training/alpha-course' },
        { name: 'Music Training', path: '/training/music-class' },
        { name: 'Evangelism Training', path: '/training/evangelism-training' },
        { name: 'Leadership Development', path: '/training/leadership-development' },
        { name: 'Prayer & Intercession', path: '/training/prayer-training' },
        { name: 'Marriage Preparation Course', path: '/training/marriage-preparation' },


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
