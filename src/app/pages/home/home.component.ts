import { Component, OnInit, signal, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from 'src/app/services/contact.service';
import { IonContent, IonGrid, IonRow, IonCol, IonList, IonItem, ToastController, IonLabel,
  IonInput, IonText, IonTextarea, IonButton, IonSpinner,
  IonButtons, IonToolbar, IonHeader, IonTitle, IonBadge } from "@ionic/angular/standalone";
import { CommonModule } from '@angular/common';
import { Link, Project, Service, Stat } from 'src/app/models/type.models';
import { ContactFormI } from '../../models/contact.models';
import { AuthService } from 'src/app/services/auth.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  standalone: true,
  imports: [IonBadge, IonTitle, IonHeader, IonToolbar, IonSpinner, IonButton, IonTextarea, IonText, IonInput, IonLabel, IonItem, IonList,
    IonCol, IonRow, IonGrid, IonContent, FormsModule, CommonModule, ReactiveFormsModule, IonButtons,
  RouterLink ]
})
export class HomeComponent implements OnInit {

  loading = signal(false);
  msgCount = signal(0);
  newSend: ContactFormI = { full_name: '', email: '', phone: '', message: ''};
  @ViewChild('content', { static: true }) content!: IonContent;
  portfolio = {
    nav: [
      { label: 'Inicio', href: '#inicio' },
      { label: 'Quién soy', href: '#quien-soy' },
      { label: 'Habilidades', href: '#habilidades' },
      { label: 'Servicios', href: '#servicios' },
      { label: 'Proyectos', href: '#proyectos' },
      { label: 'Contacto', href: '#contacto' },
    ] as Link[],

    hero: {
      badge: 'Asistente Virtual · Desarrollo & Automatización',
      titleHtml: `Damos soluciones <span class="accent">prácticas</span><br/> a tus necesidades`,
      subtitle: `Hola! Soy José Rijo, Asistente Virtual especializado en desarrollo tecnológico
      y automatización de procesos. Apoyo a profesionales, emprendedores y empresas a optimizar
      su gestión digital con soluciones prácticas: con páginas web, aplicaciones moviles,
      bases de datos funcionales, asesorias tecnologicas y tecnologia actuales  para ganar tiempo
      y eficiencia.`,
      cta: { label: 'Contáctame', href: '#contacto' } as Link,
    },

    about: {
      title: '¿Quién soy?',
      desc:
        'Asistente Virtual especializado en desarrollo tecnológico y automatización de procesos. ' +
        'Páginas web, apps móviles, bases de datos y consultoría para profesionales y empresas.',
      tools: ['HTML', 'CSS', 'TypeScript', 'Angular', 'Ionic', 'Python', 'Flask', 'Supabase', 'MySQL'],
    },

    skills: {
      title: 'Habilidades',
      subtitle: [

        {hab: 'Creatividad'},
        {hab: 'Responsabilidad'},
        {hab: 'Calidad'},
        { hab: 'Integridad'},
        {hab: 'Pensamiento crítico'},
        {hab: 'Habilidades técnicas'},
        {hab: 'Conocimientos en desarrollo de software'},
        {hab: 'Habilidades de trabajo en equipo'},
        {hab: 'Comunicación efectiva'},
        {hab: 'Gestión del tiempo'},
        {hab: 'Adaptabilidad'},
      ],
      stats: [
        { label: 'Desarrollo de Software' },
        { label: 'Habilidades técnicas' },
        { label: 'Soporte & Mejora continua' },
      ] as Stat[],
    },

    services: {
      title: 'Servicios que ofrezmos',
      items: [
        {
          title: '🔧 Desarrollo de Sistemas',
          desc1: 'Páginas web básicas y profesionales en HTML, CSS, JavaScript, Angular, Ionic, Python & Flask.',
          desc2: 'Aplicaciones moviles en Android Studio + Kotlin con todas las novedades de hoy en dia.',
          desc3: 'Bases de datos en Supabase, Firabase, MySql y Postgres para todo tipo de registro.',
        },
        {
          title: '🖥 Soporte digital',
          desc1: 'Mantenimiento básico y avanzado de páginas web y sistemas ya creados.',
          desc2: 'Asesoría para elegir las mejores herramientas digitales para tu negocio.'
        },
      ] as Service[],
    },

    projects: {
      title: 'Proyectos',
      items: [
        { title: 'SGE',
          desc: `Es una aplicación para todo tipo de solicitudes, una herramienta que
          centraliza, organiza y automatiza el proceso de recibir, atender y hacer seguimiento
           a las solicitudes de servicios o información de los usuarios`,
           img: 'assets/img/gse.png',
          web: 'https://sge-app.vercel.app/', href: 'https://sge-app.vercel.app/' },

        { title: 'Tourism Help',
          desc: ` Es una aplicación móvil que enriquece la experiencia del viajero al
          ofrecer información personalizada y en tiempo real, permitir poder conocer
          lugares a plenitud, es decir, tienes a mano todos los lugares Turistico,
          Culturales, Hoteles, Restaurantes, Playas, Rios, Balneario, Villas y mas
          de un lugar especifico, el cual permite una mayor experiencia de conocer
          un lugar por completo y a plenitud.`,
          img: 'assets/img/th.png',
          web: 'https://play.google.com/store/apps/details?id=com.jrdevsoft.tourismhelp', href: 'https://play.google.com/store/apps/details?id=com.jrdevsoft.tourismhelp' },
        { title: 'ResidentPay',
          desc: `Es una aplicación que se utiliza para gestionar los pagos de residentes
           de manera digital o personal, la cual permite a los residentes pagar sus cuotas,
           como expensas de condominio o alquiler, de forma segura y cómoda a través de sus
            teléfonos móviles,  tabletas o cualquier dispositivo.`,
          img: 'assets/img/resident.png',
          web: 'https://play.google.com/store/apps/details?id=com.jrdevsoft.residentpay', href: 'https://play.google.com/store/apps/details?id=com.jrdevsoft.residentpay' },
      ] as Project[],
    },

    contact: {
      title: 'Contacto',
      subtitle: 'Escríbeme y te responderé a la brevedad posible.',
      channels: [
        { label: 'Tel: +1 809-902-8301', href: 'tel:+18099028301' },
        { label: 'Email: jr.devsoft@gmail.com', href: 'mailto:jr.devsoft@gmail.com' },
        { label: 'Web: www.jr-portfolio.com', href: 'https://www.jr-portfolio.com' },
      ] as Link[],
    },
  };


  form = this.fb.group({
    full_name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  constructor(
    private fb: FormBuilder,
    private contact: ContactService,
    private toastCont: ToastController,
    private auth: AuthService) {}

    ngOnInit() {
      this.refreshCount();
      // puedes actualizar cada 30s si quieres live refresh:
      setInterval(() => this.refreshCount(), 30000);
    }

     // ---------- Teléfono ----------
  private digitsOnly(s: string): string {
      return (s ?? '').replace(/\D+/g, '');
  }
  private formatPhone(value: string): string {
      const d = this.digitsOnly(value).slice(0, 10);
      if (d.length <= 3) return d;
      if (d.length <= 6) return `${d.slice(0,3)}-${d.slice(3)}`;
      return `${d.slice(0,3)}-${d.slice(3,6)}-${d.slice(6)}`;
  }
  onPhoneInput(ev: any) {
      const raw: string = ev?.detail?.value ?? ev?.target?.value ?? '';
      const formatted = this.formatPhone(raw);
      this.form.patchValue({ phone: formatted }, { emitEvent: false });
      this.ctrl('phone')!.updateValueAndValidity({ onlySelf: true });
  }
  onPhoneKeyDown(ev: KeyboardEvent) {
      const allowed = ['Backspace','Delete','ArrowLeft','ArrowRight','Tab'];
      if (allowed.includes(ev.key)) return;
      if (!/^\d$/.test(ev.key)) ev.preventDefault();
  }
  private phoneValidator = (c: AbstractControl) => {
      const len = this.digitsOnly(String(c.value ?? '')).length;
      return len === 10 ? null : { phone: true };
  };

  ctrl(n: string) { return this.form.get(n)!; }
    async refreshCount() {
      if (this.isAuth()) {
        const count = await this.contact.unreadCount();
        this.msgCount.set(count);
      }
    }
    isAuth = () => this.auth.isAuthenticated();
    logout() { this.auth.signOut(); }
   async presentToast(message: string) {
    const toast = await this.toastCont.create({
      message: message,
      duration: 3000,
      position: 'bottom',
      color: 'dark'
    });
    await toast.present(); // Presenta el toast
  }

  async go(id: string, offset = 64) {
    const el = document.getElementById(id);
    if (!el) return;
    const scrollEl = await this.content.getScrollElement();
    const y = el.getBoundingClientRect().top + scrollEl.scrollTop - offset;
    await this.content.scrollToPoint(0, y, 500); // smooth 500ms
  }
  async submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    try {
      this.loading.set(true);
      await this.contact.create(this.form.value as any);
      this.form.reset();
      this.presentToast('¡Gracias! Tu mensaje fue enviado.')
    } catch (e: any) {
      console.error(e);
      this.presentToast('No se pudo enviar. Intenta de nuevo.');
    } finally {
      this.loading.set(false);
    }
  }

  async addState() {
    this.contact.sendMessage(this.newSend).subscribe({
      next: () => {
        this.newSend = { full_name: '', email: '', phone: '', message: ''};
      },
      error: (err) => {
        console.error(err);
        this.presentToast('No se pudo enviar. Intenta de nuevo.');
      }
    });
    }

  get f() { return this.form.controls; }

}
