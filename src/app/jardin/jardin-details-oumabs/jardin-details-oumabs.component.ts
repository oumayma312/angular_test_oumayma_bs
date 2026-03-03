import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { JardinOumabs } from '../../models/jardin-oumabs';
import { JardinService } from '../../services/jardin.service';

@Component({
  selector: 'app-jardin-details-oumabs',
  templateUrl: './jardin-details-oumabs.component.html',
  styleUrl: './jardin-details-oumabs.component.scss'
})
export class JardinDetailsOumabsComponent implements OnInit {
  jardin?: JardinOumabs;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private jardinService: JardinService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.jardinService.get(id).subscribe(j => this.jardin = j);
  }

  back(): void {
    this.router.navigateByUrl('/jardin/list');
  }
}


