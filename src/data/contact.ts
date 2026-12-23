import type { HeadingWord } from './common';
import { site } from './common';

export const contactData = {
  headingWords: [
    { t: "Let's" },
    { t: 'talk', serif: true },
  ] satisfies HeadingWord[],
  description:
    'Have a product idea, a freelance project, or an open engineering role? Send over the details and I will get back to you soon.',
  email: site.email,
  form: {
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'you@example.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell me about your project, timeline, or role...',
    messageHint: '30 minimum, 5 words',
    submitTop: 'SEND MESSAGE',
    submitBottom: 'SEND →',
    submittingTop: 'SENDING...',
    submittingBottom: 'ONE MOMENT',
  },
  messages: {
    nameRequired: 'Please enter your name',
    emailRequired: 'Please enter your email',
    emailInvalid: 'That email does not look right',
    messageRequired: 'Please write a message',
    messageTooShort: 'Please add a little more detail, at least 30 characters and 5 words',
    successFallback: 'Thanks, your message is in. I will get back to you soon.',
    serverErrorFallback:
      'Something went wrong on my end. Please try again in a bit, or email me directly.',
  },
  directEmail: {
    eyebrow: 'Or email me directly',
    clickToCopy: 'Click to copy',
    openMailApp: 'Open in your mail app',
    copiedToast: '✓ Copied to clipboard',
  },
} as const;
