import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
    selector: 'app-about',
    templateUrl: './about.component.html',
    styleUrls: ['./about.component.css'],
    standalone: false
})
export class AboutComponent implements OnInit {

  constructor(
    private meta: Meta,
    private title: Title,
  ) {
    this.title.setTitle('impermeabilizantes y grifos | Importadora JV');
    this.meta.updateTag({
      name: 'description',
      content: 'Importadora JV es una empresa boliviana con sede en Santa Cruz de la Sierra especializada en impermeabilizantes, grifos y conexiones'
    });
    this.meta.updateTag({
      name: 'keywords',
      content: 'impermeabilizante viapol viqua plasbohn membranas goteras grifos Bolivia Santa Cruz'
    });
  }

  ngOnInit(): void {
  }

}
