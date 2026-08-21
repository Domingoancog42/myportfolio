import React, { useState } from 'react';
import { profile } from '../../data/profile';
import { CONTACT_ENDPOINT, FORM_LIMITS } from '../../utils/constants';
import { cx, isValidEmail } from '../../utils/helpers';
import Button from '../common/Button';
import Icon from '../common/Icon';
import styles from './ContactForm.module.css';

const EMPTY_FORM = { name: '', email: '', message: '', website: '' };

const validate = ({ name, email, message }) => {
  const errors = {};

  if (!name.trim()) errors.name = 'Please enter your name.';
  else if (name.trim().length > FORM_LIMITS.nameMax) errors.name = 'That name is a little long.';

  if (!email.trim()) errors.email = 'Please enter your email address.';
  else if (!isValidEmail(email)) errors.email = 'That does not look like a valid email address.';

  if (!message.trim()) errors.message = 'Please enter a message.';
  else if (message.trim().length < FORM_LIMITS.messageMin)
    errors.message = `Please write at least ${FORM_LIMITS.messageMin} characters.`;
  else if (message.length > FORM_LIMITS.messageMax)
    errors.message = `Please keep it under ${FORM_LIMITS.messageMax} characters.`;

  return errors;
};

/** Opens the visitor's mail client with the message pre-filled. */
const openMailClient = ({ name, email, message }) => {
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\n—\n${name}\n${email}`);
  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
};

/**
 * Contact form for a static host.
 * With no endpoint configured it validates locally and hands off to the
 * visitor's mail client; with one set it POSTs JSON straight from the browser.
 * See CONTACT_ENDPOINT in src/utils/constants.js.
 */
export const ContactForm = () => {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));

    // Clear a field's error as soon as the visitor starts fixing it.
    setErrors((current) => (current[name] ? { ...current, [name]: undefined } : current));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Honeypot: real visitors never see this field, bots fill it in.
    if (values.website) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle');
      return;
    }

    if (!CONTACT_ENDPOINT) {
      openMailClient(values);
      setStatus('success');
      setValues(EMPTY_FORM);
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          message: values.message,
        }),
      });

      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);

      setStatus('success');
      setValues(EMPTY_FORM);
    } catch {
      setStatus('error');
    }
  };

  const isSubmitting = status === 'submitting';

  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    disabled: isSubmitting,
    className: cx(styles.input, errors[name] && styles.inputError),
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="contact-name" className={styles.label}>
            Name
          </label>
          <input type="text" autoComplete="name" {...fieldProps('name')} />
          {errors.name ? (
            <p id="contact-name-error" className={styles.error}>
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-email" className={styles.label}>
            Email
          </label>
          <input type="email" autoComplete="email" {...fieldProps('email')} />
          {errors.email ? (
            <p id="contact-email-error" className={styles.error}>
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message" className={styles.label}>
          Message
        </label>
        <textarea rows={6} {...fieldProps('message')} />
        {errors.message ? (
          <p id="contact-message-error" className={styles.error}>
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot — hidden from people, tempting to bots. */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          type="text"
          id="contact-website"
          name="website"
          value={values.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className={styles.actions}>
        <Button type="submit" iconRight="send" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send message'}
        </Button>

        <p className={styles.note}>
          {CONTACT_ENDPOINT
            ? 'I usually reply within a couple of days.'
            : 'This opens your email client with the message ready to send.'}
        </p>
      </div>

      <div role="status" aria-live="polite">
        {status === 'success' ? (
          <p className={cx(styles.feedback, styles.feedbackSuccess)}>
            <Icon name="check" size={16} />
            <span>
              {CONTACT_ENDPOINT
                ? 'Thanks — your message is on its way.'
                : 'Your email client should now be open with the message ready to send.'}
            </span>
          </p>
        ) : null}

        {status === 'error' ? (
          <p className={cx(styles.feedback, styles.feedbackError)}>
            <Icon name="alert" size={16} />
            <span>
              Something went wrong sending that. Please email me directly at{' '}
              <a href={`mailto:${profile.email}`} className={styles.inlineLink}>
                {profile.email}
              </a>
              .
            </span>
          </p>
        ) : null}
      </div>
    </form>
  );
};

export default ContactForm;
