import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { HomeComponent } from './core/home/home.component';
import { NotfoundComponent } from './core/notfound/notfound.component';
import { HeaderComponent } from './core/header/header.component';
import { FooterComponent } from './core/footer/footer.component';
import { JardinListOumabsComponent } from './jardin/jardin-list-oumabs/jardin-list-oumabs.component';
import { JardinFormOumabsComponent } from './jardin/jardin-form-oumabs/jardin-form-oumabs.component';
import { JardinAddOumabsComponent } from './jardin/jardin-add-oumabs/jardin-add-oumabs.component';
import { JardinUpdateOumabsComponent } from './jardin/jardin-update-oumabs/jardin-update-oumabs.component';
import { JardinDetailsOumabsComponent } from './jardin/jardin-details-oumabs/jardin-details-oumabs.component';

@NgModule({
  declarations: [
      AppComponent,
      HeaderComponent,
      FooterComponent,
      HomeComponent,
      NotfoundComponent,
      JardinListOumabsComponent,
      JardinFormOumabsComponent,
      JardinAddOumabsComponent,
      JardinUpdateOumabsComponent,
      JardinDetailsOumabsComponent
    ],
    imports: [
      BrowserModule,
      AppRoutingModule,
      RouterModule,
      ReactiveFormsModule,
      HttpClientModule
    ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
