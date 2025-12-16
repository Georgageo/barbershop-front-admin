import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';

interface SidebarItem {
  label: string;
  icon: string;
  link: string;
}
@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    RouterModule,
    RouterOutlet
  ],
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent implements OnInit{
  sidebar: SidebarItem[] = [
    { label: 'Appointments', icon: 'pi pi-home', link: '/admin/dashboard' },
    { label: 'Barbers', icon: 'pi pi-users', link: '/admin/users' },
    { label: 'Gallery', icon: 'pi pi-images', link: '/admin/projects' },
    { label: 'Products', icon: 'pi pi-lock', link: '/products' },
    { label: 'Settings', icon: 'pi pi-cog', link: '/settings' }
  ];

  ngOnInit(): void {
    console.log('Dashboard')
  }
}
