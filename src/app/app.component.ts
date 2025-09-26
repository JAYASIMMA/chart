import { Component } from '@angular/core';
import { EChartsOption } from 'echarts';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  chartOptions: EChartsOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    legend: {
      data: ['English', 'Social Science', 'Basics of AI', 'Total Marks (English)', 'Total Marks (Social Science)', 'Total Marks (AI)']
    },
    xAxis: {
      type: 'category',
      data: [
        '1st Terminal examination',
        'Quarterly examination',
        '2nd Terminal examination'
      ]
    },
    yAxis: { type: 'value' },
    series: [
      {
        name: 'Total Marks (English)',
        type: 'bar',
        data: [40, 30, 40],
        itemStyle: { color: 'rgba(128,128,128,0.3)' },
        barGap: '-100%',
        barCategoryGap: '40%',
        z: 0
      },
      {
        name: 'English',
        type: 'bar',
        data: [38, 26, 38],
        itemStyle: { color: '#e67e22' },
        label: { show: true, position: 'top' },
        z: 1
      },
      {
        name: 'Total Marks (Social Science)',
        type: 'bar',
        data: [46, 46, 39],
        itemStyle: { color: 'rgba(128,128,128,0.3)' },
        barGap: '-100%',
        barCategoryGap: '40%',
        z: 0
      },
      {
        name: 'Social Science',
        type: 'bar',
        data: [46, 46, 39],
        itemStyle: { color: '#1abc9c' },
        label: { show: true, position: 'top' },
        z: 1
      },
      {
        name: 'Total Marks (AI)',
        type: 'bar',
        data: [120, 120, 120],
        itemStyle: { color: 'rgba(128,128,128,0.3)' },
        barGap: '-100%',
        barCategoryGap: '40%',
        z: 0
      },
      {
        name: 'Basics of AI',
        type: 'bar',
        data: [104, 110, 112],
        itemStyle: { color: '#2c3e50' },
        label: { show: true, position: 'top', color: '#000' },
        z: 1
      }
    ]
  };
}
