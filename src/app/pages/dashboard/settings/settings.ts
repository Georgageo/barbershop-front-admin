import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { TabsModule } from 'primeng/tabs';
import { ServicesComponent } from './services/services';
import { WorkingHoursComponents } from './working-hours/working-hours';
import { Tab } from '../../../../core/interfaces/tab.interface';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    TabsModule, 
  ],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class SettingsComponent implements OnInit{
  tabs: Tab[];


  constructor() {
      this.tabs = [
       {
        icon: 'pi-prime',
        label: 'services',
        value: 'services',
        component: ServicesComponent,
        allowedRoles: ['super_admin', 'client_admin'],
      },
      {
        icon: 'pi-cog',
        label: 'workingHours',
        value: 'workingHours',
        component: WorkingHoursComponents,
        allowedRoles: ['super_admin', 'client_admin'],
      },
    ]
  }

  ngOnInit(): void {
    this
  }
  
  
  
}
