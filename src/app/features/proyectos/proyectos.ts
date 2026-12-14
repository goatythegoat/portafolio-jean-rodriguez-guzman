import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
@Component({
 selector: 'app-proyectos',
 standalone: true,
 imports: [RouterLink, RouterLinkActive],
 templateUrl: './proyectos.html',
 styleUrl: './proyectos.css'
})
export class Proyectos {}