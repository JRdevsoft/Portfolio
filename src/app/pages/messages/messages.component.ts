import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactRow } from 'src/app/models/type.models';
import { ContactService } from 'src/app/services/contact.service';
import { ReplyService } from 'src/app/services/reply.service';
import { IonCol, IonContent, IonGrid, IonRow, IonItem, IonLabel, IonInput, IonTextarea, IonButton, IonButtons, IonTitle, IonToolbar, IonHeader, IonBackButton } from "@ionic/angular/standalone";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-messages',
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.scss'],
  standalone: true,
  imports: [IonBackButton, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonTextarea, IonInput, IonLabel, IonItem, IonRow, IonGrid, IonContent,
    IonCol, ReactiveFormsModule, CommonModule, FormsModule ]
})
export class MessagesComponent {

  loading = signal(false);
  sending = signal(false);
  rows = signal<ContactRow[]>([]);
  selected = signal<ContactRow | null>(null);

  form = this.fb.group({
    to: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(3)]],
    body: ['', [Validators.required, Validators.minLength(5)]],
  });

  constructor(
    private fb: FormBuilder,
    private contacts: ContactService,
    private reply: ReplyService) {}

  async ionViewWillEnter() {
    await this.load();
    await this.contacts.markAllRead();
  }

  async load() {
    this.loading.set(true);
    try {
      const data = await this.contacts.list(100);
      this.rows.set(data as any);
    } finally { this.loading.set(false); }
  }

  pick(row: ContactRow) {
    this.selected.set(row);
    this.form.patchValue({
      to: row.email,
      subject: `Re: Tu mensaje - ${row.full_name}`,
      body: `Hola ${row.full_name},\n\nGracias por contactarme. Sobre tu mensaje:\n"${row.message}"\n\nMi respuesta:\n`,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async send() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    try {
      this.sending.set(true);
      await this.reply.replyEmail(this.form.value.to!, this.form.value.subject!, this.form.value.body!);
      alert('Respuesta enviada ✅');
      this.selected.set(null);
      this.form.reset();
    } catch (e: any) {
      console.error(e); alert(e.message ?? 'No se pudo enviar la respuesta');
    } finally {
      this.sending.set(false);
    }
  }

}
