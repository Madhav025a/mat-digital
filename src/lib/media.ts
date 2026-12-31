// Media is served from public/media so the site works on any host, not only Lovable hosting.
const file = (name: string) => ({ url: `/media/${name}` });

export const truck = file("waste-truck.jpg");
export const forest = file("forest.jpg");
export const mark = file("mat-digital-mark.png");
export const testimonialVideo = file("mat-digital-testimonial.mp4");
export const testimonialPoster = file("mat-digital-testimonial-poster.jpg");
export const cedarloop = file("demo-cedarloop-logo.png");
export const ridgewater = file("demo-ridgewater-logo.png");
export const verdantshield = file("demo-verdantshield-logo.png");
export const clearcycle = file("demo-clearcycle-logo.png");
export const canopyworks = file("demo-canopyworks-logo.png");
export const riverwise = file("demo-riverwise-logo.png");
export const sunfield = file("demo-sunfield-logo.png");
export const googleMark = file("google-mark-transparent.png");
