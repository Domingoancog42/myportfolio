import React, { useState } from 'react';
import { profile } from './portfolioData';

const initialValues = { name: '', email: '', message: '' };
const contactEndpoint = process.env.REACT_APP_CONTACT_ENDPOINT
  || 'http://localhost/my-portfolio/my-portfolio/api/contact.php';

const validate = (values) => {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please add your name.';
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Please add a valid email.';
  if (values.message.trim().length < 12) errors.message = 'Please write at least 12 characters.';
  return errors;
};

export const MangaContactForm = () => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState('idle');

  const change = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus('idle');
  };

  const submit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    if (website) {
      setValues(initialValues);
      setStatus('success');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: 'Portfolio Contact',
          message: values.message.trim(),
          website,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false || result.success === 'false') throw new Error('Delivery failed');

      setValues(initialValues);
      setWebsite('');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return <form className="manga-contact-form" action={contactEndpoint} method="POST" noValidate onSubmit={submit}>
    <input className="form-honeypot" type="text" name="website" value={website} onChange={(event) => setWebsite(event.target.value)} tabIndex="-1" autoComplete="off" aria-hidden="true" />

    <div className="manga-field">
      <label htmlFor="manga-name">YOUR NAME</label>
      <input
        id="manga-name"
        name="name"
        type="text"
        autoComplete="name"
        placeholder="e.g. John Doe"
        value={values.name}
        onChange={change}
        aria-invalid={Boolean(errors.name)}
        aria-describedby={errors.name ? 'manga-name-error' : undefined}
      />
      {errors.name && <span id="manga-name-error">{errors.name}</span>}
    </div>

    <div className="manga-field">
      <label htmlFor="manga-email">YOUR EMAIL</label>
      <input
        id="manga-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="e.g. john@example.com"
        value={values.email}
        onChange={change}
        aria-invalid={Boolean(errors.email)}
        aria-describedby={errors.email ? 'manga-email-error' : undefined}
      />
      {errors.email && <span id="manga-email-error">{errors.email}</span>}
    </div>

    <div className="manga-field">
      <label htmlFor="manga-message">YOUR MESSAGE</label>
      <textarea
        id="manga-message"
        name="message"
        rows="5"
        placeholder="What would you like to build or discuss?"
        value={values.message}
        onChange={change}
        aria-invalid={Boolean(errors.message)}
        aria-describedby={errors.message ? 'manga-message-error' : undefined}
      />
      {errors.message && <span id="manga-message-error">{errors.message}</span>}
    </div>

    <button type="submit" className="ink-button red-button contact-submit-btn" disabled={status === 'sending'}>
      {status === 'sending' ? 'SENDING...' : <>▷ SEND MESSAGE</>}
    </button>
    {status === 'success' && <p className="form-message" role="status">MESSAGE SENT — THANK YOU FOR REACHING OUT.</p>}
    {status === 'error' && <p className="form-message error" role="alert">MESSAGE COULD NOT BE SENT. <a href={`mailto:${profile.email}`}>EMAIL ME DIRECTLY.</a></p>}
  </form>;
};

export default MangaContactForm;
