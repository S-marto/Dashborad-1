import { Component } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-sales-chart',
  standalone: true,
  imports: [BaseChartDirective],  // ✅ se usa BaseChartDirective, no NgChartsModule
  templateUrl: './sales-chart.html',
  styleUrls: ['./sales-chart.css'],
})
export class SalesChart {
  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
    datasets: [
      {
        label: 'Ingresos',
        data: [15500, 21200, 18500, 24000, 23500, 24000, 12000],
        tension: 0.3,
        pointRadius: 4,
        borderWidth: 2,
        fill: false,
      },
    ],
  };

  public lineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    plugins: { legend: { display: true } },
    scales: { y: { beginAtZero: false } },
  };
}
