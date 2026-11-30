'use client';

import { useState } from 'react';
import style from './style.module.css'

interface FormData {
  name: string;
  email: string;
  textarea: string;
}

type Status = 'idle' | 'sending' | 'success' | 'error';

const ContactForm = () => {
  const [status, setStatus] = useState<Status>('idle');
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    textarea: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: JSON.stringify({
          access_key: "e0bd6f29-bdf5-4864-8246-9a1de91eaade",
          name: formData.name,
          email: formData.email,
          message: formData.textarea,
      }),
        headers: { 'Content-Type': 'application/json' }
      });

      const result = await response.json();

      if (result.success) {
        setFormData({ name: '', email: '', textarea: '' });
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="card h-fit max-w-6xl p-5 md:p-12" id="form">
      <div className={style.decorationLeft} aria-hidden="true"></div>
      <form id="contactForm" onSubmit={handleSubmit} aria-label="Formulaire de contact">
        <div className="mb-6">
          <div className="mx-0 mb-1 sm:mb-4">
            <div className="mx-0 mb-1 sm:mb-4">
              <label htmlFor="name" className="block pb-1 text-xs uppercase tracking-wider text-white">Votre nom</label>
              <input 
                type="text" 
                id="name" 
                autoComplete="name" 
                placeholder="Votre nom" 
                required
                className="mb-2 w-full rounded-md border border-gray-400 py-2 pl-2 pr-4 shadow-md text-black sm:mb-0"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="mx-0 mb-1 sm:mb-4">
              <label htmlFor="email" className="block pb-1 text-xs uppercase tracking-wider text-white">Votre Email</label>
              <input 
                type="email" 
                id="email" 
                autoComplete="email" 
                placeholder="Votre email address" 
                required
                className="mb-2 w-full rounded-md border border-gray-400 py-2 pl-2 pr-4 shadow-md text-black  sm:mb-0"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="mx-0 mb-1 sm:mb-4">
            <label htmlFor="textarea" className="block pb-1 text-xs uppercase tracking-wider text-white">Votre message</label>
            <textarea 
              id="textarea" 
              name="textarea"
              cols={30} 
              rows={5} 
              placeholder="Écrivez votre message..."
              required
              className="mb-2 w-full rounded-md border border-gray-400 py-2 pl-2 pr-4 shadow-md text-black sm:mb-0"
              value={formData.textarea}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="text-center">
          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full bg-blue-800 text-white px-6 py-3 font-xl rounded-md sm:mb-0 hover:bg-blue-700 disabled:opacity-60"
          >
            {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
          </button>
        </div>
        <p
          role="status"
          aria-live="polite"
          className={`mt-4 text-center text-sm ${status === 'error' ? 'text-red-400' : 'text-green-400'}`}
        >
          {status === 'success' && 'Merci, votre message a bien été envoyé.'}
          {status === 'error' && "Une erreur est survenue lors de l'envoi. Veuillez réessayer."}
        </p>
      </form>
      <div className={style.decorationRight} aria-hidden="true"></div>
    </div>
  );
};

export default ContactForm;
