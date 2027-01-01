export const portal = {
  studentRegister: 'https://portal.shiksharatanindia.org/register',
  studentLogin: 'https://portal.shiksharatanindia.org/login',
  schoolRegister: 'https://portal.shiksharatanindia.org/register-as-school',
  website: 'https://shiksharatanindia.org/',
  email: 'info@shiksharatanindia.org',
  phone: '0124-4861748',
  whatsapp: 'https://wa.me/919667767244',
}

export const programmes = [
  { slug: 'smart-achievers', name: 'Smart Achievers Scholarship', short: 'For Classes 6–10', classes: 'Classes 6–10', level: 'Intermediate', description: 'A scholarship pathway designed to recognise analytical thinking, subject knowledge and competitive readiness.', format: 'Two-phase assessment', subjects: 'Programme details to be confirmed by Shiksharatan India Foundation.', image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1000&q=85' },
  { slug: 'rising-scholar', name: 'The Rising Scholar Scholarship', short: 'For Classes 11–12', classes: 'Classes 11–12', level: 'Advanced', description: 'An academic recognition pathway for senior school students focused on excellence and future readiness.', format: 'Programme details to be confirmed by Shiksharatan India Foundation.', subjects: 'Programme details to be confirmed by Shiksharatan India Foundation.', image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=85' },
  { slug: 'little-champ', name: 'Little Champ Talent Hunt', short: 'For Classes 1–5', classes: 'Classes 1–5', level: 'Foundation', description: 'A welcoming talent and learning assessment that encourages young learners to build confidence and strengthen their academic foundations.', format: 'Single-phase assessment', subjects: 'English and Hindi medium; multiple-choice format. No negative marking, as stated in the published 2025 programme material. Confirm current rules before launch.', image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85' },
]

export const faqs = [
  { q: 'Who can apply for the scholarship programmes?', a: 'The Foundation’s published programme information lists students in Classes 1–12 across three categories. Please check the official portal for current eligibility and open application periods.' },
  { q: 'Are students from all school boards eligible?', a: 'The Foundation’s published registration information states that students from recognised school boards across India can apply. Current terms should be confirmed on the official portal.' },
  { q: 'How do students register?', a: 'Students should use the Foundation’s existing registration portal. This redesign does not collect or process student registrations.' },
  { q: 'Can a school become a partner?', a: 'Schools can use the official school registration portal or contact the Foundation directly for partnership guidance.' },
  { q: 'Where can I find examination dates and rewards?', a: 'Current dates, rewards, subjects and examination conditions must be checked in official programme announcements and the registration portal.' },
]

export const navigation = [
  { label: 'About', to: '/about' },
  { label: 'Scholarships', to: '/scholarships', children: programmes.map(p => ({ label: p.name, to: '/scholarships/' + p.slug })) },
  { label: 'Students', to: '/students' },
  { label: 'Schools', to: '/schools' },
  { label: 'Mentors', to: '/mentors' },
  { label: 'More', to: '/internship', children: [{ label: 'Internship', to: '/internship' }, { label: 'Gallery', to: '/gallery' }, { label: 'News', to: '/news' }, { label: 'FAQs', to: '/faqs' }, { label: 'Contact', to: '/contact' }] },
]