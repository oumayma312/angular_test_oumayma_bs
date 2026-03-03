import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JardinComponent } from './jardin.component';

const routes: Routes = [{ path: '', component: JardinComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class JardinRoutingModule { }
