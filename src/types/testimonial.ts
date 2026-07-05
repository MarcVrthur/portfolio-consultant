/* ─── Types pour les témoignages clients ─── */

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  position: string;
  company: string;
  location?: string;
}
