import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ValidatorFn, AbstractControl, FormArray } from '@angular/forms';

@Component({
  selector: 'app-lob-flow',
  templateUrl: './lob-flow.component.html',
  styleUrls: ['./lob-flow.component.css']
})
export class LOBFlowComponent {
  currentStep = 0;
  steps = [
    { title: 'Create LOB', icon: 'bi bi-building' },
    { title: 'Select Service', icon: 'bi bi-gear' },
    { title: 'Provider Config', icon: 'bi bi-people' }
  ];

  lobForm: FormGroup;
  mockProviders = ['Provider A', 'Provider B', 'Provider C', 'Provider D'];
  serviceOptions = [
    { label: 'SMS-OTP', value: 'SMS-OTP' },
    { label: 'SMS-NOTP', value: 'SMS-NOTP' },
    { label: 'EMAIL-OTP', value: 'EMAIL-OTP' },
    { label: 'EMAIL-NOTP', value: 'EMAIL-NOTP' },
    { label: 'WHATSAPP-TEMPLATE', value: 'WHATSAPP-TEMPLATE' }
  ];

  selectedTabIndex = 0;

  constructor(private fb: FormBuilder) {
    this.lobForm = this.fb.group({
      lobName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      services: [[], this.minSelectedValidator(1)],
      serviceProviders: this.fb.array([])
    });

    this.lobForm.get('services')?.valueChanges.subscribe((services: string[]) => {
      this.f['services'].updateValueAndValidity();
      this.selectedTabIndex = 0;
      this.setServiceProvidersFormArray(services);
    });
  }

  get f() {
    return this.lobForm.controls;
  }

  get serviceProvidersArray(): FormArray {
    return this.lobForm.get('serviceProviders') as FormArray;
  }

  get selectedServices(): string[] {
    return this.f['services'].value || [];
  }

  minSelectedValidator(min: number): ValidatorFn {
    return (control: AbstractControl) => {
      const value = control.value;
      return Array.isArray(value) && value.length >= min ? null : { minSelected: true };
    };
  }

  setServiceProvidersFormArray(services: string[]) {
    const arr = this.serviceProvidersArray;
    while (arr.length !== 0) {
      arr.removeAt(0);
    }
    services.forEach(() => {
      arr.push(
        this.fb.group({
          provider: ['', Validators.required],
          weight: ['', [Validators.required, Validators.min(0), Validators.max(100), Validators.pattern('^[0-9]+$')]]
        })
      );
    });
  }

  selectTab(index: number) {
    this.selectedTabIndex = index;
  }

  nextStep() {
    if (this.currentStep === 0) {
      if (this.f['lobName'].invalid || this.f['email'].invalid) {
        this.f['lobName'].markAsTouched();
        this.f['email'].markAsTouched();
        return;
      }
    }
    if (this.currentStep === 1) {
      if (this.f['services'].invalid) {
        this.f['services'].markAsTouched();
        return;
      }
    }
    if (this.currentStep === 2) {
      if (this.serviceProvidersArray.invalid) {
        this.serviceProvidersArray.markAllAsTouched();
        return;
      }
    }
    if (this.currentStep < this.steps.length - 1) {
      this.currentStep++;
    } else {
      if (this.lobForm.invalid) {
        this.lobForm.markAllAsTouched();
        return;
      }
      alert('LOB Created Successfully!');
      this.lobForm.reset();
      this.serviceProvidersArray.clear();
      this.selectedTabIndex = 0;
      this.currentStep = 0;
    }
  }

  prevStep() {
    if (this.currentStep > 0) {
      this.currentStep--;
    }
  }
}
