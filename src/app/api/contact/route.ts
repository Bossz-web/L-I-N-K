import { Resend } from 'resend';

const resend = new Resend('re_eBRuapAG_Api8rYibRfPSkGGmJUJsJZYV');

resend.emails.send({
  from: 'onboarding@resend.dev',
  to: 'kolawolepsalmson@gmail.com',
  subject: 'Hello World',
  html: '<p>Congrats on sending your <strong>first email</strong>!</p>'
});