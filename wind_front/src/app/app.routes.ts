import { Routes } from '@angular/router';
import {FooterComponent} from "./footer/footer.component";
import {HomeComponent} from "./home/home.component";

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'footer', component: FooterComponent }
];
