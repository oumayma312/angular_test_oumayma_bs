import { Component, OnInit } from '@angular/core';
import { JardinOumabs } from '../../models/jardin-oumabs';
import { JardinService } from '../../services/jardin.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-jardin-list-oumabs',
  templateUrl: './jardin-list-oumabs.component.html',
  styleUrl: './jardin-list-oumabs.component.scss'
})
export class JardinListOumabsComponent implements OnInit {
  jardins: JardinOumabs[] = [];

  constructor(private jardinService: JardinService, public router: Router) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.jardinService.getAll().subscribe(data => this.jardins = data);
  }

  edit(j: JardinOumabs): void {
    this.router.navigate(['/jardin/update', j.id]);
  }

  delete(j: JardinOumabs): void {
    this.jardinService.delete(j.id).subscribe(() => this.load());
  }
}

