import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {HttpErrorResponse} from '@angular/common/http';
import {RegisterRequest} from '../../../shared/model/registerRequest';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-registration',
  styleUrl: './registration.css',
  templateUrl: './registration.html',
})
export class Registration {
  //private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  emailAlreadyExistsError = signal(false);
  registrationError = signal(false);

  username = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(/\S/)],
  });

  email = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });

  password = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(8)],
  });

  confirmPassword = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required],
  });

  registerForm = new FormGroup({
    username: this.username,
    email: this.email,
    password: this.password,
    confirmPassword: this.confirmPassword,
  });

  register(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.emailAlreadyExistsError.set(false);
    this.registrationError.set(false);

    const registerRequest: RegisterRequest = {
      username: this.username.value,
      email: this.email.value,
      password: this.password.value,
    };

    // this.authService.register(registerRequest).subscribe({
    //   next: () => {
    //     this.router.navigate(['/']);
    //   },
    //   error: (error: HttpErrorResponse) => {
    //     if (error.status === 409) {
    //       this.emailAlreadyExistsError.set(true);
    //     } else {
    //       this.registrationError.set(true);
    //     }
    //   },
    // });
  }
}
