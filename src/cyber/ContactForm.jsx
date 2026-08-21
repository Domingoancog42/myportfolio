import React, { useState } from 'react';
import { profile } from './portfolioData';

const emptyForm = { name: '', email: '', subject: '', message: '' };
const validate = (values) => { const errors = {}; if (!values.name.trim()) errors.name = 'Enter your name.'; if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Enter a valid email address.'; if (!values.subject.trim()) errors.subject = 'Enter a subject.'; if (values.message.trim().length < 12) errors.message = 'Write at least 12 characters.'; return errors; };

const Field = ({ label, name, type = 'text', multiline, values, errors, onChange }) => {
  const id = `field-${name}`;
  const shared = { id, name, value: values[name], onChange, 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `${id}-error` : undefined };
  return <div className="field"><label htmlFor={id}>{label}</label>{multiline ? <textarea rows="6" {...shared} /> : <input type={type} autoComplete={name === 'name' ? 'name' : name === 'email' ? 'email' : 'off'} {...shared} />}{errors[name] && <span id={`${id}-error`} className="field-error">{errors[name]}</span>}</div>;
};

export const ContactForm = () => {
  const [values, setValues] = useState(emptyForm); const [errors, setErrors] = useState({}); const [submitted, setSubmitted] = useState(false);
  const updateField = (event) => { const { name, value } = event.target; setValues((current) => ({ ...current, [name]: value })); setErrors((current) => ({ ...current, [name]: undefined })); setSubmitted(false); };
  const submit = (event) => { event.preventDefault(); const nextErrors = validate(values); setErrors(nextErrors); if (Object.keys(nextErrors).length) return; const subject = encodeURIComponent(values.subject); const body = encodeURIComponent(`${values.message}\n\n— ${values.name}\n${values.email}`); window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`; setSubmitted(true); setValues(emptyForm); };
  return <form className="contact-form" noValidate onSubmit={submit}><div className="form-grid"><Field label="NAME" name="name" values={values} errors={errors} onChange={updateField} /><Field label="EMAIL" name="email" type="email" values={values} errors={errors} onChange={updateField} /></div><Field label="SUBJECT" name="subject" values={values} errors={errors} onChange={updateField} /><Field label="MESSAGE" name="message" multiline values={values} errors={errors} onChange={updateField} /><button className="button button-primary" type="submit">TRANSMIT MESSAGE <span aria-hidden="true">↗</span></button><p className="form-note">Form validation runs before opening your mail client.</p>{submitted && <p className="form-success" role="status">MESSAGE PACKET READY — your mail client should now be open.</p>}</form>;
};

export default ContactForm;
