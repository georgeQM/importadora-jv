import { Component, OnInit, Input, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';  
import { BrowserModule } from '@angular/platform-browser';
import { CompartidosService, Producto } from 'src/app/services/compartidos.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detalle-producto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalle-producto.component.html',
  styleUrl: './detalle-producto.component.css'
})
/* @NgModule({
...
}) */
export class DetalleProductoComponent implements OnInit {
  public product: Producto;
  constructor(
    private compartidos_service: CompartidosService,
    private route: ActivatedRoute
  ){
    this.product = this.compartidos_service.getProducto();
  }
  ngOnInit(): void {
    this.product = this.compartidos_service.getProducto();
    if(Object.keys(this.product).length === 0){
      const paramProductName = this.route.snapshot.paramMap.get('producto');
      this.product = this.compartidos_service.getProductoByUrlName(paramProductName);
    }
  }
  buyThis(){
    window.open('https://wa.me/59171635250?text=Hola,+estoy+interesado+en+el+producto+'+this.product.nombre,'_blank');
  }
}
