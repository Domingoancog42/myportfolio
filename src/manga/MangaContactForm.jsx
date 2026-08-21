import React, { useState } from 'react';
import { profile } from './portfolioData';

const initialValues = { name: '', email: '', subject: '', message: '' };
const contactEndpoint = process.env.REACT_APP_CONTACT_ENDPOINT
  || 'http://localhost/my-portfolio/my-portfolio/api/contact.php';

const validate = (values) => {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please add your name.';
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Please add a valid email.';
  if (!values.subject.trim()) errors.subject = 'Please add a subject.';
  if (values.message.trim().length < 12) errors.message = 'Please write at least 12 characters.';
  return errors;
};

const Field = ({ label, name, values, errors, onChange, textarea = false }) => {
  const id = `manga-${name}`;
  const props = {
    id,
    name,
    value: values[name],
    onChange,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${id}-error` : undefined,
  };

  return <div className="manga-field">
    <label htmlFor={id}>{label}</label>
    {textarea
      ? <textarea rows="6" {...props} />
      : <input type={name === 'email' ? 'email' : 'text'} autoComplete={name === 'email' ? 'email' : name === 'name' ? 'name' : 'off'} {...props} />}
    {errors[name] && <span id={`${id}-error`}>{errors[name]}</span>}
  </div>;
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
          subject: values.subject.trim(),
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
    <div className="manga-form-row">
      <Field label="NAME" name="name" values={values} errors={errors} onChange={change} />
      <Field label="EMAIL" name="email" values={values} errors={errors} onChange={change} />
    </div>
    <Field label="SUBJECT" name="subject" values={values} errors={errors} onChange={change} />
    <Field label="MESSAGE" name="message" values={values} errors={errors} onChange={change} textarea />
    <button type="submit" className="ink-button red-button" disabled={status === 'sending'}>
      {status === 'sending' ? 'SENDING...' : <>SEND MESSAGE <span>→</span></>}
    </button>
    {status === 'success' && <p className="form-message" role="status">MESSAGE SENT — THANK YOU FOR REACHING OUT.</p>}
    {status === 'error' && <p className="form-message error" role="alert">MESSAGE COULD NOT BE SENT. <a href={`mailto:${profile.email}`}>EMAIL ME DIRECTLY.</a></p>}
  </form>;
};

export default MangaContactForm;
