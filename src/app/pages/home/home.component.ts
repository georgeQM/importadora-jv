import { Component, OnInit, Input } from '@angular/core';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { CompartidosService } from '../../services/compartidos.service';
import { Observable } from 'rxjs';
import { promise } from 'protractor';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  @Input() imagenes: object;
  public categorias: [any];

  constructor(
    private compartidos_service: CompartidosService,
    private route: ActivatedRoute,
    private router: Router
    ) { }

  ngOnInit(): void {
    this.categorias = this.compartidos_service.getCategorias();
    console.log(this.categorias);
  }

  setCategoria(id){
    console.log(id);
    this.compartidos_service.setIdCategoria(id);
    this.compartidos_service.filtrarByIdCategoria(id);
    //this.compartidos_service.getProductosByIdCategoria(id);
    // console.log(this.compartidos_service.filtrados);
    this.router.navigate(['/productos']);
  }

}
