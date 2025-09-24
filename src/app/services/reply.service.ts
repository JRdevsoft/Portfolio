import { Injectable } from '@angular/core';
import { supabase } from 'src/app/core/supabase.client';

@Injectable({
  providedIn: 'root'
})
export class ReplyService {
  async replyEmail(to: string, subject: string, body: string) {
    const { data, error } = await supabase.functions.invoke('reply_contact', {
      body: { to, subject, body }
    });
    if (error) throw error;
    return data;
  }
}
