import {
  Component,
  Injectable
} from '@angular/core';
import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';
import {
  map,
  Observable,
  of
} from "rxjs";
import {WindForecast} from "./models/wind-forecast";
import {WeatherData} from "./models/weather-data";

@Injectable({
  providedIn: 'root',
})
export class WeatherService {

  private apiUrl = 'http://localhost:8080/api/mistraltracker';

  constructor(private http: HttpClient) {}

  /** Dernière mesure */
  getCurrentWeather(): Observable<WeatherData> {
    return this.http.get<WeatherData>(`${this.apiUrl}/current`);
  }

  /** Historique */
  getWeatherHistory(): Observable<WeatherData[]> {
    return this.http.get<WeatherData[]>(`${this.apiUrl}/history`);
  }
}
