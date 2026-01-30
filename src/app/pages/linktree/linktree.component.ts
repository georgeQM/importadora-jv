import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-linktree',
  imports: [],
  templateUrl: './linktree.component.html',
  styleUrl: './linktree.component.css',
})
export class LinktreeComponent {
   links = [
    { label: 'Facebook', url: 'https://www.facebook.com/importadorajvbolivia', icon: 'fab fa-facebook-f' },
    { label: 'WhatsApp', url: 'https://wa.me/59167978690', icon: 'fab fa-whatsapp' },
    { label: 'TikTok', url: 'https://www.tiktok.com/@donviapol?_r=1&_t=ZS-93VVjspAwQ0', icon: 'fab fa-tiktok' },
    { label: 'YouTube', url: 'https://www.youtube.com/channel/UCa7uj_dxAsqldCc48bB1_bw', icon: 'fab fa-youtube' },
    { label: 'Ubicación', url: 'https://maps.app.goo.gl/heydWRAXwe7UeHFp8', icon: 'fas fa-map-marker-alt' }
  ];
}
