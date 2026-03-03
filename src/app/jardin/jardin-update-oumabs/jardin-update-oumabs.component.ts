import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { JardinOumabs } from '../../models/jardin-oumabs';
import { JardinService } from '../../services/jardin.service';

@Component({
  selector: 'app-jardin-update-oumabs',
  templateUrl: './jardin-update-oumabs.component.html',
  styleUrl: './jardin-update-oumabs.component.scss'
})
export class JardinUpdateOumabsComponent implements OnInit {
  jardinForm!: FormGroup;
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private jardinService: JardinService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.jardinForm = new FormGroup({
      adresse: new FormControl('', [Validators.required, Validators.minLength(3)]),
      status: new FormControl(false),
      date_entretien: new FormControl('', Validators.required),
      surface: new FormControl(0, [Validators.required, Validators.min(0)])
    });

    this.jardinService.get(this.id).subscribe(j => this.jardinForm.patchValue(j));
  }

  submit(): void {
    if (this.jardinForm.invalid) {
      this.jardinForm.markAllAsTouched();
      return;
    }
    const updated: JardinOumabs = { id: this.id, ...this.jardinForm.value } as JardinOumabs;
    this.jardinService.update(this.id, updated).subscribe(() => {
      this.router.navigateByUrl('/jardin/list');
    });
  }
}

