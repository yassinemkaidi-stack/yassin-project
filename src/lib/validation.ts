import type { TranslationDictionary } from '../i18n/translations';
import type { ContactInquiryInput } from '../types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function extractDisplayName(
  rawValue: string,
  messages: TranslationDictionary['welcome']
): { displayName: string | null; error: string | null } {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return { displayName: null, error: messages.validationEmpty };
  }

  let candidate = trimmed;
  if (trimmed.includes('@')) {
    const beforeAt = trimmed.split('@')[0]?.trim() ?? '';
    if (!beforeAt) {
      return { displayName: null, error: messages.validationInvalidEmailPrefix };
    }
    candidate = beforeAt;
  }

  if (candidate.length > 120) {
    return { displayName: null, error: messages.validationTooLong };
  }

  return { displayName: candidate, error: null };
}

export function sanitizeDisplayUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (trimmed.startsWith('/') || trimmed.startsWith('data:image/')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function validateContactForm(
  input: ContactInquiryInput,
  messages: TranslationDictionary['validation']
): Partial<Record<keyof ContactInquiryInput, string>> {
  const errors: Partial<Record<keyof ContactInquiryInput, string>> = {};

  const name = input.senderName.trim();
  if (!name) errors.senderName = messages.nameRequired;
  else if (name.length < 2) errors.senderName = messages.nameMin;
  else if (name.length > 120) errors.senderName = messages.nameMax;

  const email = input.senderEmail.trim();
  if (!email) errors.senderEmail = messages.emailRequired;
  else if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    errors.senderEmail = messages.emailInvalid;
  }

  const subject = input.subject.trim();
  if (!subject) errors.subject = messages.subjectRequired;
  else if (subject.length < 2 || subject.length > 160) {
    errors.subject = messages.subjectLength;
  }

  const message = input.message.trim();
  if (!message) errors.message = messages.messageRequired;
  else if (message.length < 10) errors.message = messages.messageMin;
  else if (message.length > 3000) errors.message = messages.messageMax;

  return errors;
}
