import { Component, OnInit, Inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { JardinOumabs } from '../../models/jardin-oumabs';
import { JardinService } from '../../services/jardin.service';
import { LogService } from '../../services/log.service';

@Component({
  selector: 'app-jardin-form-oumabs',
  templateUrl: './jardin-form-oumabs.component.html',
  styleUrl: './jardin-form-oumabs.component.scss'
})
export class JardinFormOumabsComponent implements OnInit {
  jardin: JardinOumabs = {
    id: 0,
    adresse: '',
    status: false,
    date_entretien: new Date(),
    surface: 0
  };

  jardinForm!: FormGroup;

  constructor(
    private router: Router,
    private jardinService: JardinService,
    @Inject(LogService) private log: LogService
  ) { }

  ngOnInit(): void {
    this.jardinForm = new FormGroup({
      adresse: new FormControl(this.jardin.adresse, [Validators.required, Validators.minLength(5)]),
      status: new FormControl(this.jardin.status),
      date_entretien: new FormControl(this.jardin.date_entretien, Validators.required),
      surface: new FormControl(this.jardin.surface, [Validators.required, Validators.min(0)])
    });
  }

  // getters for template
  get adresse() { return this.jardinForm.get('adresse'); }
  get status() { return this.jardinForm.get('status'); }
  get date_entretien() { return this.jardinForm.get('date_entretien'); }
  get surface() { return this.jardinForm.get('surface'); }

  submit(): void {
    if (this.jardinForm.invalid) {
      this.jardinForm.markAllAsTouched();
      return;
    }

    const payload: JardinOumabs = { ...this.jardin, ...this.jardinForm.value } as JardinOumabs;
    this.log.log(payload);

    this.jardinService.addJardin(payload).subscribe({
      next: data => {
        this.log.log('Jardin saved: ' + JSON.stringify(data));
        this.router.navigateByUrl('/jardin/list');
      },
      error: err => {
        this.log.error('Save failed: ' + err);
      }
    });
  }
}
