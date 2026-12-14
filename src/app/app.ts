import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/components/header/header';
import { Footer } from './shared/components/footer/footer';
import { Inicio} from './features/inicio/inicio';
import { SobreMi } from './features/sobre mi/sobre-mi';
import { Habilidades } from './features/habilidades/habilidades'; 
import { Contacto } from './features/contacto/contacto';
import { Proyectos} from './features/proyectos/proyectos'
@Component({
 selector: 'app-root',
 standalone: true,
 imports: [RouterOutlet, Header, Footer, Inicio, SobreMi, Habilidades, Contacto, Proyectos],
 templateUrl: './app.html',
 styleUrl: './app.css'
})
export class App {}