import { Component, Input } from '@angular/core';


@Component({
    selector: 'app-body',
    templateUrl: './body.component.html',
    standalone: false
})

export class BodyComponent {
  @Input() imagenes: object;
    
}