import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isSidebarVisible = false;
  username: string | null = "";
  profilePic: string | null = "";

  constructor(private authService: AuthService) { }

  ngOnInit(): void {
      this.username = this.authService.getFirstName();
      this.profilePic = this.authService.getUserPicture();
  }

  logout() {
    this.authService.logout();
  }

  menuItems = [
    { name: 'Dashboard', icon: 'fa-tachometer-alt', link: '/dashboard' },
    { name: 'Skill Analysis', icon: 'fa-chart-line', link: '/skill-analysis' }
    // Add more menu items here in the future
    // { name: 'Profile', icon: 'fa-user', link: '/profile' },
  ];

  toggleSidebar() {
    this.isSidebarVisible = !this.isSidebarVisible;
  }
}
