export type Link = { label: string; label1: string; label2: string; href: string };
export type Service = { title: string; desc1: string; desc2: string; desc3: string; icon?: string };
export type Project = { title: string; desc: string; img: string; web: string; href: string;  badge?: string; link?: Link };
export type Stat = { label: string; value?: string };
export type ContactRow = { id:string; full_name:string; email:string; phone?:string; message:string; created_at:string };

