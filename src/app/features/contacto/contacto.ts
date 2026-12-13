import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
@Component({
 selector: 'app-contacto',
 standalone: true,
 imports: [RouterLink, RouterLinkActive],
 templateUrl: './contacto.html',
 styleUrl: './contacto.css'
})
export class Contacto {}