import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { AboutComponent } from './pages/about/about.component';
import { DetalleProductoComponent } from './pages/detalle-producto/detalle-producto.component';
import { PrivacyPolicyComponent } from './pages/privacy-policy/privacy-policy.component';
import { LocationsComponent } from './pages/locations/locations.component';
import { LinktreeComponent } from './pages/linktree/linktree.component';



const routes: Routes = [
    { path: 'home', component: HomeComponent },
    { path: 'productos', component: ProductosComponent },
    { path: 'about', component: AboutComponent },
    { path: 'producto/:producto', component: DetalleProductoComponent },
    { path: 'locaciones', component: LocationsComponent },
    { path: 'descargar-fichas-tecnicas', redirectTo: '/assets/Pdfs/fichas-tecnicas-2024.pdf', pathMatch: 'full' },
    { path: 'politica-de-privacidad', component: PrivacyPolicyComponent },
    { path: 'linktree', component: LinktreeComponent },
    { path: '',   redirectTo: '/home', pathMatch: 'full' },
    { path: '**', component: HomeComponent }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule {}
