import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { JardinOumabs } from '../../models/jardin-oumabs';
import { JardinService } from '../../services/jardin.service';

@Component({
  selector: 'app-jardin-add-oumabs',
  templateUrl: './jardin-add-oumabs.component.html',
  styleUrl: './jardin-add-oumabs.component.scss'
})
export class JardinAddOumabsComponent implements OnInit {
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
    private jardinService: JardinService
  ) { }
  ngOnInit(): void {
    this.jardinForm = new FormGroup({
      adresse: new FormControl(this.jardin.adresse, [Validators.required, Validators.minLength(3)]),
      status: new FormControl(this.jardin.status),
      date_entretien: new FormControl(this.jardin.date_entretien, Validators.required),
      surface: new FormControl(this.jardin.surface, [Validators.required, Validators.min(0)])
    });
  }

  // convenience getters for template binding
  get adresse() { return this.jardinForm.get('adresse'); }
  get status() { return this.jardinForm.get('status'); }
  get date_entretien() { return this.jardinForm.get('date_entretien'); }
  get surface() { return this.jardinForm.get('surface'); }

  submitJardinForm(): void {
    console.log(this.jardinForm.value);
    this.jardinService.addJardin(this.jardinForm.value).subscribe({
      next: (data) => {
        console.log('Jardin added successfully: ' + JSON.stringify(data));
        this.router.navigateByUrl('/jardin/list');
      },
      error: (err) => {
        console.error('Error adding jardin: ' + err);
      }
    });
  }}
