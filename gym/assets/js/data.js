var GYM_IMAGES = {
  hero1: 'assets/images/hero/hero1.jpg',
  hero2: 'assets/images/hero/hero2.jpg',
  hero3: 'assets/images/hero/hero3.jpg',
  hero4: 'assets/images/hero/hero4.jpg',
  hero5: 'assets/images/hero/hero5.jpg',
  hero6: 'assets/images/hero/hero6.jpg',
  hero7: 'assets/images/hero/hero7.jpg',
  hero8: 'assets/images/hero/hero8.jpg',
  logo: 'assets/images/logo/logo.jpg',
  pageAbout: 'assets/images/gallery/about-hero.jpg',
  pageClasses: 'assets/images/gallery/classes-heroj.jpg',
  pageTrainers: 'assets/images/gallery/trainers.jpg',
  pagePricing: 'assets/images/gallery/gym-pricin.jpg',
  pageGallery: 'assets/images/gallery/gallery.jpg',
  pageContact: 'assets/images/gallery/contact.jpg',
  about1: 'assets/images/gallery/about1.jpg',
  about2: 'assets/images/gallery/about2.jpg',
  why1: 'assets/images/gallery/why1.jpg',
  why2: 'assets/images/gallery/why2.jpg',
  statsBg: 'assets/images/gallery/stat-bg.jpg',
  pricingBg: 'assets/images/gallery/gym-pricin.jpg',
  cta: 'assets/images/gallery/contact.jpg',
  before: 'assets/images/gallery/before.jpg',
  after: 'assets/images/gallery/after.jpg',
  class1: 'assets/images/gallery/before.jpg',
  class2: 'assets/images/gallery/CLASS1.jpg',
  class3: 'assets/images/gallery/class3.jpg',
  class4: 'assets/images/gallery/class4.jpg',
  class5: 'assets/images/gallery/class5.jpg',
  class6: 'assets/images/gallery/class6.jpg',
  trainer1: 'assets/images/gallery/trainer1.jpg',
  trainer2: 'assets/images/gallery/trainer2.jpg',
  trainer3: 'assets/images/gallery/trainer3.jpg',
  trainer4: 'assets/images/gallery/trainer4.jpg',
  trainer5: 'assets/images/gallery/trainer5.jpg',
  trainer6: 'assets/images/gallery/trainer6.jpg',
  gallery1: 'assets/images/gallery/gallery1.jpg',
  gallery2: 'assets/images/gallery/gallery2.jpg',
  gallery3: 'assets/images/gallery/gallery3.jpg',
  gallery4: 'assets/images/gallery/gallery4.jpg',
  gallery5: 'assets/images/gallery/gallery5.jpg',
  gallery6: 'assets/images/gallery/gallery6.jpg',
  gallery7: 'assets/images/gallery/gallery7.jpg',
  gallery8: 'assets/images/gallery/gallery8.jpg',
  gallery9: 'assets/images/gallery/gallery9.jpg',
  gallery10: 'assets/images/gallery/gallery10.jpg',
  gallery11: 'assets/images/gallery/gallery11.jpg',
  gallery12: 'assets/images/gallery/gallery12.jpg',
  testimonial1: 'assets/images/gallery/testimonial1.jpg',
  testimonial2: 'assets/images/gallery/testimonial2.jpg',
  testimonial3: 'assets/images/gallery/testimonial3.jpg'
};

window.GYM_IMAGES = GYM_IMAGES;
window.GYM_DATA = {
  heroImages: [GYM_IMAGES.hero1, GYM_IMAGES.hero2, GYM_IMAGES.hero3, GYM_IMAGES.hero4, GYM_IMAGES.hero5, GYM_IMAGES.hero6, GYM_IMAGES.hero7, GYM_IMAGES.hero8],
  partners: ['HYDRAFIT', 'BLUEFORM', 'PULSELAB', 'VELOX', 'KINETIC+', 'RECOVERIQ'],
  stats: [
    { label: 'Members transformed', value: 4800, suffix: '+' },
    { label: 'Weekly classes', value: 96, suffix: '' },
    { label: 'Expert coaches', value: 24, suffix: '' },
    { label: 'Member rating', value: 98, suffix: '%' }
  ],
  why: [
    { icon: '◆', title: 'Personal onboarding', text: 'Movement screens and goal mapping before your first full session.' },
    { icon: '↗', title: 'Progress tracking', text: 'Benchmarks, check-ins and visual goals keep momentum clear.' },
    { icon: '✦', title: 'Premium studios', text: 'Blue light, white surfaces and pro equipment create a focused atmosphere.' },
    { icon: '○', title: 'Recovery built in', text: 'Mobility, breathwork and guided cooldowns help you train longer.' },
    { icon: '▣', title: 'Class variety', text: 'Strength, boxing, HIIT, cycling, mobility and performance blocks.' },
    { icon: '★', title: 'Coach culture', text: 'Every coach learns your name, goals and training preferences.' }
  ],
  classes: [
    { title: 'Blue Strength', category: 'Strength', time: '50 min', image: GYM_IMAGES.class1, text: 'Barbells, dumbbells and structured progressions for strong foundations.' },
    { title: 'Pulse HIIT', category: 'Cardio', time: '40 min', image: GYM_IMAGES.class2, text: 'Intervals, sleds and athletic conditioning under electric blue light.' },
    { title: 'Box + Burn', category: 'Cardio', time: '45 min', image: GYM_IMAGES.class3, text: 'Technical boxing rounds paired with sweat-heavy conditioning.' },
    { title: 'Velocity Ride', category: 'Cardio', time: '45 min', image: GYM_IMAGES.class4, text: 'Music-driven cycling with climbs, sprints and measured power targets.' },
    { title: 'Mobility Reset', category: 'Recovery', time: '35 min', image: GYM_IMAGES.class5, text: 'Joint prep, stretch flows and breathwork for better movement quality.' },
    { title: 'Athlete Engine', category: 'Strength', time: '55 min', image: GYM_IMAGES.class6, text: 'Performance drills, power work and smart finishers for athletic capacity.' }
  ],
  trainers: [
    { name: 'Maya Stone', role: 'Strength Director', image: GYM_IMAGES.trainer1, bio: 'Builds confident lifters with technical cues and progressive plans.' },
    { name: 'Noah Cruz', role: 'HIIT Specialist', image: GYM_IMAGES.trainer2, bio: 'Turns conditioning into high-energy, measurable performance sessions.' },
    { name: 'Iris Lane', role: 'Mobility Coach', image: GYM_IMAGES.trainer3, bio: 'Helps members move better, recover faster and feel more durable.' },
    { name: 'Leo Grant', role: 'Boxing Coach', image: GYM_IMAGES.trainer4, bio: 'Teaches clean technique while keeping sessions sharp and intense.' },
    { name: 'Ava Chen', role: 'Cycle Lead', image: GYM_IMAGES.trainer5, bio: 'Creates immersive rides with rhythm, resistance and stamina targets.' },
    { name: 'Kai Brooks', role: 'Performance Coach', image: GYM_IMAGES.trainer6, bio: 'Blends speed, strength and agility for athletes and weekend warriors.' }
  ],
  plans: [
    { name: 'Foundation', price: '$89', tagline: 'Start strong', features: ['Unlimited open gym', '2 classes weekly', 'Monthly body scan', 'Recovery lounge access'] },
    { name: 'Performance', price: '$149', tagline: 'Most popular', featured: true, features: ['Unlimited classes', 'Quarterly coach review', 'Priority booking', 'Recovery lounge access'] },
    { name: 'Elite Coaching', price: '$249', tagline: 'Maximum support', features: ['Unlimited classes', '4 personal sessions', 'Weekly goal review', 'Nutrition guidance'] }
  ],
  gallery: [
    { title: 'Apex Blue space 1', image: GYM_IMAGES.gallery1 },
    { title: 'Apex Blue space 2', image: GYM_IMAGES.gallery2 },
    { title: 'Apex Blue space 3', image: GYM_IMAGES.gallery3 },
    { title: 'Apex Blue space 4', image: GYM_IMAGES.gallery4 },
    { title: 'Apex Blue space 5', image: GYM_IMAGES.gallery5 },
    { title: 'Apex Blue space 6', image: GYM_IMAGES.gallery6 },
    { title: 'Apex Blue space 7', image: GYM_IMAGES.gallery7 },
    { title: 'Apex Blue space 8', image: GYM_IMAGES.gallery8 },
    { title: 'Apex Blue space 9', image: GYM_IMAGES.gallery9 },
    { title: 'Apex Blue space 10', image: GYM_IMAGES.gallery10 },
    { title: 'Apex Blue space 11', image: GYM_IMAGES.gallery11 },
    { title: 'Apex Blue space 12', image: GYM_IMAGES.gallery12 }
  ],
  testimonials: [
    { name: 'Jules Parker', image: GYM_IMAGES.testimonial1, quote: 'The coaches made strength training feel premium, precise and fun. I finally know what to do every week.' },
    { name: 'Sam Rivera', image: GYM_IMAGES.testimonial2, quote: 'Classes are intense but never chaotic. The whole space feels calm, clean and motivating.' },
    { name: 'Nina Brooks', image: GYM_IMAGES.testimonial3, quote: 'My first 90 days changed my energy, posture and confidence more than any plan I tried before.' }
  ],
  faqs: [
    { question: 'Do beginners feel comfortable here?', answer: 'Yes. Every new member receives a movement screen and class recommendations before starting.' },
    { question: 'Can I tour before joining?', answer: 'Yes. Use the contact page to book a guided tour and coach consultation.' },
    { question: 'Are classes included in memberships?', answer: 'Classes are included based on the membership tier you choose.' },
    { question: 'Do you offer personal training?', answer: 'Yes. Personal coaching is available as a standalone service and included in Elite Coaching.' }
  ]
};

window.applyLocalImages = function (root) {
  var scope = root || document;
  scope.querySelectorAll('[data-image-key]').forEach(function (img) {
    var key = img.getAttribute('data-image-key');
    if (GYM_IMAGES[key]) {
      img.src = GYM_IMAGES[key];
      img.onerror = function () {
        img.removeAttribute('src');
        img.classList.add('image-missing');
        img.setAttribute('aria-label', img.alt || 'Local image unavailable');
      };
    }
  });
};

window.applyLocalBackgrounds = function () {
  var stats = document.querySelector('.image-band');
  if (stats) stats.style.backgroundImage = "linear-gradient(rgba(37,99,235,.86),rgba(29,78,216,.86)), url('" + GYM_IMAGES.statsBg + "')";
  document.querySelectorAll('.pricing-band').forEach(function (band) {
    band.style.backgroundImage = "linear-gradient(rgba(248,250,252,.94),rgba(248,250,252,.94)), url('" + GYM_IMAGES.pricingBg + "')";
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function () {
    window.applyLocalImages();
    window.applyLocalBackgrounds();
  });
} else {
  window.applyLocalImages();
  window.applyLocalBackgrounds();
}
