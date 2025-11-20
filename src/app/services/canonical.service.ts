import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class CanonicalService {
  constructor(private router: Router) {}

  createLink() {
    let link: HTMLLinkElement | null = document.querySelector("link[rel='canonical']");
    if (link) {
      document.head.removeChild(link);
    }

    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);

    // Define la URL limpia sin index.html ni parámetros
    const cleanUrl = `${window.location.origin}${this.router.url.split('?')[0].split('#')[0]}`;
    link.setAttribute('href', cleanUrl);
  }
}
