// Presentation contract; no local placeholder testimonials.
export type Testimonial = {
  id: string;
  name: string;
  text: string;
  date?: string;
  relationship?: string;
  initiative?: string;
  photo?: string;
  photoAlt?: string;
  photoAuthorized?: boolean;
  published: boolean;
};
export function publishedTestimonials(items: Testimonial[]) {
  return items.filter((item) => item.published && item.name.trim() && item.text.trim());
}
