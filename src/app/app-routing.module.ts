import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './core/home/home.component';
import { NotfoundComponent } from './core/notfound/notfound.component';

// jardin components
import { JardinListOumabsComponent } from './jardin/jardin-list-oumabs/jardin-list-oumabs.component';
import { JardinAddOumabsComponent } from './jardin/jardin-add-oumabs/jardin-add-oumabs.component';
import { JardinDetailsOumabsComponent } from './jardin/jardin-details-oumabs/jardin-details-oumabs.component';
import { JardinUpdateOumabsComponent } from './jardin/jardin-update-oumabs/jardin-update-oumabs.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  
  { path: 'jardin/list', component: JardinListOumabsComponent },
  { path: 'jardin/add', component: JardinAddOumabsComponent },
  { path: 'jardin/details/:id', component: JardinDetailsOumabsComponent },
  { path: 'jardin/update/:id', component: JardinUpdateOumabsComponent },
  
  { path: '**', component: NotfoundComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
