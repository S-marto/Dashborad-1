import { Component, signal } from '@angular/core';
import { ContactList } from './components/contact-list/contact-list';
import { Topbar } from './components/topbar/topbar'; 
import { Sidebar } from './components/sidebar/sidebar';
import { SalesChart } from './components/sales-chart/sales-chart';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ContactList, Topbar, Sidebar, SalesChart],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
// export class AppComponent { }

export class App {
  protected readonly title = signal('dashboard-app');
}
