import { Component, OnInit, Input, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';  
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.css'
})
export class LocationsComponent implements OnInit {
  public ciudades = [
    { 
      nombre: 'Santa Cruz', 
      locaciones: [
        {
          nombre: 'Alto San Pedro',
          ubicacion: 'https://maps.app.goo.gl/DAad1JfRahgvbTiH7'
        }
      ] 
    },
    { 
      nombre: 'La Paz', 
      locaciones: [] 
    },
    { 
      nombre: 'Cochabamba', 
      locaciones: [] 
    }
  ];
  constructor(){
    /* this.ciudades = [
      { nombre: 'Ciudad 1', locaciones: ['Locación 1', 'Locación 2', 'Locación 3'] },
      { nombre: 'Ciudad 2', locaciones: ['Locación A', 'Locación B', 'Locación C'] },
      { nombre: 'Ciudad 3', locaciones: ['Locación X', 'Locación Y', 'Locación Z'] },
    ]; */
    console.log(this.ciudades);
  }
  ngOnInit(): void {
    /* this.ciudades = [
      { nombre: 'Ciudad 1', locaciones: ['Locación 1', 'Locación 2', 'Locación 3'] },
      { nombre: 'Ciudad 2', locaciones: ['Locación A', 'Locación B', 'Locación C'] },
      { nombre: 'Ciudad 3', locaciones: ['Locación X', 'Locación Y', 'Locación Z'] },
    ]; */
    console.log(this.ciudades);

  }
}
