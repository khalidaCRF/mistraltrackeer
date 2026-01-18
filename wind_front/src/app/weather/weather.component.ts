import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { MatCardModule } from '@angular/material/card';

import { CarouselModule } from 'primeng/carousel';
import { ChartModule } from 'primeng/chart';

import { WeatherService } from '../weather.service';
import { WeatherData } from '../models/weather-data';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [
    HttpClientModule,
    DatePipe,
    MatCardModule,
    CarouselModule,
    ChartModule
  ],
  templateUrl: './weather.component.html',
  styleUrl: './weather.component.scss'
})
export class WeatherComponent implements OnInit {

  current?: WeatherData;

  history: WeatherData[] = [];

  speedData: any;
  directionData: any;
  chartOptions: any;

  responsiveOptions = [
    { breakpoint: '1024px', numVisible: 3, numScroll: 1 },
    { breakpoint: '768px', numVisible: 2, numScroll: 1 },
    { breakpoint: '560px', numVisible: 1, numScroll: 1 }
  ];

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    this.loadCurrentWeather();
    this.loadHistory();
  }


  private loadCurrentWeather(): void {
    this.weatherService.getCurrentWeather().subscribe({
      next: data => this.current = data,
      error: err => console.error('Error loading current weather', err)
    });
  }

  private loadHistory(): void {
    this.weatherService.getWeatherHistory().subscribe({
      next: data => {
        this.history = data;

        const labels = data
          .map(d => new Date(d.timestamp).toLocaleTimeString())
          .reverse();

        this.speedData = {
          labels,
          datasets: [{
            label: 'Wind Speed (km/h)',
            data: data.map(d => d.windSpeed).reverse(),
            fill: false
          }]
        };

        this.directionData = {
          labels,
          datasets: [{
            label: 'Wind Direction (°)',
            data: data.map(d => d.windDirection).reverse(),
            fill: false
          }]
        };

        this.chartOptions = {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: { beginAtZero: true }
          }
        };
      }
    });
  }



  getCompassRotation(direction?: number): string {
    if (direction === null || direction === undefined) {
      return 'rotate(0deg)';
    }
    return `rotate(${direction}deg)`;
  }


  getCardinalDirection(direction?: number): string {
    if (direction === null || direction === undefined) return '';

    if (direction >= 337.5 || direction < 22.5) return 'N';
    if (direction < 67.5) return 'NE';
    if (direction < 112.5) return 'E';
    if (direction < 157.5) return 'SE';
    if (direction < 202.5) return 'S';
    if (direction < 247.5) return 'SW';
    if (direction < 292.5) return 'W';
    if (direction < 337.5) return 'NW';
    return '';
  }

}
