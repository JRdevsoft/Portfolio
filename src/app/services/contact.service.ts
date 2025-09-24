import { Injectable } from '@angular/core';
import { supabase } from 'src/app/core/supabase.client';
import { ContactFormI } from '../models/contact.models';
import { from, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  private table = 'contacts';

  async create(payload: ContactFormI) {
    const { data, error } = await supabase
      .from(this.table)
      .insert(payload)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  sendMessage(fieldContact: ContactFormI): Observable<any> {
    return from(supabase.from(this.table).insert([fieldContact]));
  }

  async list(limit = 50) {
    const { data, error } = await supabase
      .from(this.table)
      .select('id, full_name, email, phone, message, created_at')
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error) throw error; return data;
  }

  async count() {
    const { count, error } = await supabase
      .from(this.table)
      .select('*', { count: 'exact', head: true });
    if (error) throw error;
    return count ?? 0;
  }

  async unreadCount() {
    const { count, error } = await supabase
      .from(this.table)
      .select('*', { count: 'exact', head: true })
      .eq('read', false);
    if (error) throw error;
    return count ?? 0;
  }

  async markAllRead() {
    const { error } = await supabase
      .from(this.table)
      .update({ read: true })
      .eq('read', false);
    if (error) throw error;
  }
}
