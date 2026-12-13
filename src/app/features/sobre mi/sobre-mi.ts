import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
@Component({
 selector: 'app-sobre-mi',
 standalone: true,
 imports: [RouterLink, RouterLinkActive],
 templateUrl: './sobre-mi.html',
 styleUrl: './sobre-mi.css'
})
export class SobreMi {}