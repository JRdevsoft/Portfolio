import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { IonContent, IonGrid, IonRow, IonCol, IonItem, IonLabel, IonInput, IonText, IonSpinner, IonButton, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton } from "@ionic/angular/standalone";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports: [IonBackButton, IonButtons, IonTitle, IonToolbar, IonHeader, IonButton, IonSpinner, IonText, IonInput, IonLabel, IonItem, IonCol, IonRow,
    IonGrid, IonContent, ReactiveFormsModule, FormsModule, CommonModule ]
})
export class LoginComponent {

  loading = signal(false);
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(5)]],
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router) {}

  async submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    try {
      this.loading.set(true);
      await this.auth.signIn(this.form.value.email!, this.form.value.password!);
      this.router.navigateByUrl('/messages', { replaceUrl: true });
    } catch (e: any) {
      console.error(e);
      alert(e.message ?? 'No se pudo iniciar sesión');
    } finally {
      this.loading.set(false);
    }
  }

  get f() { return this.form.controls; }

}
