import {FC, memo, useCallback, useMemo, useState} from 'react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

const ContactForm: FC = memo(() => {
  const defaultData = useMemo(
    () => ({
      name: '',
      email: '',
      message: '',
    }),
    [],
  );

  const [data, setData] = useState<FormData>(defaultData);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const onChange = useCallback(
    <T extends HTMLInputElement | HTMLTextAreaElement>(event: React.ChangeEvent<T>): void => {
      const {name, value} = event.target;
      setData(prev => ({...prev, [name]: value}));
    },
    [],
  );

  const handleSendMessage = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setStatus('submitting');

      try {
        const formData = new FormData();
        formData.append('access_key', '53bffde3-dff2-44b6-9bf4-72f0ca6feada');
        formData.append('subject', `New Portfolio Message from ${data.name}`);
        formData.append('name', data.name);
        formData.append('email', data.email);
        formData.append('message', data.message);

        const response = await fetch('https://web3forms.com', {
          method: 'POST',
          body: formData,
        });

        const result = await response.json();
        if (result.success) {
          setStatus('success');
          setData(defaultData);
        } else {
          console.error('Web3Forms error:', result);
          setStatus('error');
        }
      } catch (err) {
        console.error('Fetch error:', err);
        setStatus('error');
      }
    },
    [data, defaultData],
  );

  const inputClasses =
    'bg-neutral-700 border-0 focus:border-0 focus:outline-none focus:ring-1 focus:ring-orange-600 rounded-md placeholder:text-neutral-400 placeholder:text-sm text-neutral-200 text-sm';

  return (
    <form className="grid min-h-[320px] grid-cols-1 gap-y-4" method="POST" onSubmit={handleSendMessage}>
      <input
        className={inputClasses}
        name="name"
        onChange={onChange}
        placeholder="Name"
        required
        type="text"
        value={data.name}
      />
      <input
        autoComplete="email"
        className={inputClasses}
        name="email"
        onChange={onChange}
        placeholder="Email"
        required
        type="email"
        value={data.email}
      />
      <textarea
        className={inputClasses}
        maxLength={2000}
        name="message"
        onChange={onChange}
        placeholder="Message"
        required
        rows={6}
        value={data.message}
      />
      <div className="flex items-center gap-x-4">
        <button
          aria-label="Submit contact form"
          className="w-max rounded-full border-2 border-orange-600 bg-stone-900 px-4 py-2 text-sm font-medium text-white shadow-md outline-none hover:bg-stone-800 focus:ring-2 focus:ring-orange-600 focus:ring-offset-2 focus:ring-offset-stone-800 disabled:opacity-50"
          disabled={status === 'submitting'}
          type="submit">
          {status === 'submitting' ? 'Sending...' : 'Send Message'}
        </button>

        {status === 'success' && (
          <p className="text-sm font-medium text-green-400">Message sent! Thank you for reaching out.</p>
        )}
        {status === 'error' && (
          <p className="text-sm font-medium text-red-400">Something went wrong. Please try again.</p>
        )}
      </div>
    </form>
  );
});

ContactForm.displayName = 'ContactForm';
export default ContactForm;


