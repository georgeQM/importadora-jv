import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Bienvenido a la pagina oficial de';
  public imagenes = [
    {
      src: '../assets/Fotos/Banners-menu/banner_1'
    },
    {
      src: '../assets/Fotos/Banners-menu/banner_2'
    },
    {
      src: '../assets/Fotos/Banners-menu/banner_3'
    },
    {
      src: '../assets/Fotos/Banners-menu/banner_4'
    },
    {
      src: '../assets/Fotos/Banners-menu/banner_5'
    }
  ];
}
