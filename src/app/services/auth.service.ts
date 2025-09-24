import { Injectable } from '@angular/core';
import { supabase } from 'src/app/core/supabase.client';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private session: any = null;
  constructor() {
    supabase.auth.getSession().then(({ data }) => this.session = data.session);
    supabase.auth.onAuthStateChange((_e, s) => {this.session = s});
  }

  isAuthenticated() { return !!this.session; }

  async signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return true;
  }

  async signOut() {
    await supabase.auth.signOut();
  }
}
