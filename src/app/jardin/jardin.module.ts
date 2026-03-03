import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { JardinRoutingModule } from './jardin-routing.module';
import { JardinComponent } from './jardin.component';


@NgModule({
  declarations: [
    JardinComponent
  ],
  imports: [
    CommonModule,
    JardinRoutingModule
  ]
})
export class JardinModule { }
