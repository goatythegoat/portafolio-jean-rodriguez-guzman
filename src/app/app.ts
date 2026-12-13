import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/components/header/header';
import { Footer } from './shared/components/footer/footer';
import { Inicio} from './features/inicio/inicio';
@Component({
 selector: 'app-root',
 standalone: true,
 imports: [RouterOutlet, Header, Footer, Inicio],
 templateUrl: './app.html',
 styleUrl: './app.css'
})
export class App {}