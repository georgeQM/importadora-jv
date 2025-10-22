import { Component, HostListener, Input } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  //title = 'Bienvenido a la pagina oficial de';
  public imagenes = [
    {
      image: '/assets/Fotos/Banners-menu/banner_1.png',
      thumbImage: '/assets/Fotos/Banners-menu/banner_1.png',
      alt: '',
      title: ''
    },
    {
      image: '/assets/Fotos/Banners-menu/banner_2.png',
      thumbImage: '/assets/Fotos/Banners-menu/banner_2.png',
      alt: '',
      title: ''
    },
    {
      image: '/assets/Fotos/Banners-menu/banner_3.png',
      thumbImage: '/assets/Fotos/Banners-menu/banner_3.png',
      alt: '',
      title: ''
    },
    {
      image: '/assets/Fotos/Banners-menu/banner_4.png',
      thumbImage: '/assets/Fotos/Banners-menu/banner_4.png',
      alt: '',
      title: ''
    },
    {
      image: '/assets/Fotos/Banners-menu/banner_5.png',
      thumbImage: '/assets/Fotos/Banners-menu/banner_5.png',
      alt: '',
      title: ''
    }
  ];
  public openMenu: boolean = false;
  isOver = false;

  constructor(private title: Title, private meta: Meta) {
  this.title.setTitle('impermeabilizantes y grifos | Importadora JV');
  this.meta.updateTag({
    name: 'description',
    content: 'Somos una empresa boliviana con sede en Santa Cruz de la Sierra, fundada en el año 2008. Nos especializamos en la importación y distribución de productos principalmente brasileños de la más alta calidad'
  });
  this.meta.updateTag({
    name: 'keywords',
    content: 'impermeabilizante viapol viqua plasbohn membranas goteras grifos Bolivia Santa Cruz'
  });
}

  // Cuando el menú cambie (por ejemplo, al hacer clic en el botón)
  toggleMenu(isOpen: boolean): void {
    this.openMenu = isOpen;
  }

  // Listener para el evento scroll
  @HostListener('window:scroll', ['$event'])
  onScroll(event: Event): void {
    if (this.openMenu) {
      this.closeMenu();
    }
  }

  // Listener para el evento touchstart
  @HostListener('document:touchstart', ['$event'])
  onTouch(event: Event): void {
    if (this.openMenu) {
      this.closeMenu();
    }
  }

  // Función que cierra el menú
  closeMenu(): void {
    this.openMenu = false;
  }

  openCloseMenu(){
    this.openMenu = !this.openMenu;
  }
}

