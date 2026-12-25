import { ChangeEvent, FocusEvent, FormEvent, useState } from 'react';
import { email as contactEmail, socialLinks } from '../data/social';
import MixiStage from './MixiStage';

const FORM_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbyNfPnU5sEqJ9ck671Cv0xH-Psfp8kQQe_R8nPuSgKVoBqie4eKXqBxwlcT1TJK_aWc/exec';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+]?[1-9]\d{0,15}$/;

const emptyForm = { name: '', email: '', phone: '', message: '' };
const initialNote = {
  text: 'Leave an email or a phone number, whichever you prefer.',
  isError: false,
};

const fields = [
  { id: 'name', label: 'Name', type: 'text', autoComplete: 'name', width: 'sm:col-span-2' },
  { id: 'email', label: 'Email', type: 'email', autoComplete: 'email', width: '' },
  { id: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', width: '' },
] as const;

const findError = ({ name, email, phone, message }: typeof emptyForm) => {
  if (!name.trim()) return 'Add your name so I know who is writing.';
  if (!email.trim() && !phone.trim()) return 'Add an email or a phone number so I can reply.';
  if (email.trim() && !EMAIL_PATTERN.test(email.trim())) return 'That email address looks incomplete.';
  if (phone.trim() && !PHONE_PATTERN.test(phone.replace(/[\s\-()]/g, ''))) {
    return 'That phone number does not look right.';
  }
  if (!message.trim()) return 'Write a short message before sending.';
  return null;
};

const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  const [note, setNote] = useState(initialNote);
  const [isAwake, setIsAwake] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setIsAwake(true);
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleBlur = (event: FocusEvent<HTMLFormElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsAwake(false);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const error = findError(form);
    if (error) {
      setNote({ text: error, isError: true });
      return;
    }

    setIsSending(true);
    try {
      await fetch(FORM_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setNote({ text: "Message sent. I'll get back to you soon.", isError: false });
      setForm(emptyForm);
    } catch {
      setNote({ text: `That did not send. Please email me at ${contactEmail}.`, isError: true });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="bg-deep text-white panel-top page-gutter py-10 lg:py-14">
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
        <div>
          <h2 className="section-title">{isAwake ? "Let's talk!" : 'Wake Mixi up'}</h2>
          <p className="mt-3 max-w-[30em] text-base font-medium">
            {isAwake
              ? "He's up. Have a project in mind or want to collaborate? Tell us everything."
              : 'He naps until someone has a project in mind. Start typing and he gets to work.'}
          </p>
          <MixiStage
            label={isAwake ? 'Mixi awake and waving' : 'Mixi asleep'}
            isAsleep={!isAwake}
            className="w-full max-w-[300px] aspect-[5/4]"
          />
          <ul className="mt-2 flex flex-wrap gap-x-5 text-[15px] font-bold">
            <li>
              <a href={`mailto:${contactEmail}`} className="nav-link text-butter">
                {contactEmail}
              </a>
            </li>
            {socialLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="nav-link">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          onFocus={() => setIsAwake(true)}
          onBlur={handleBlur}
          tabIndex={-1}
          noValidate
          className="clay-form"
        >
          <img
            src="/island/letterbox.webp"
            alt=""
            width="320"
            height="320"
            loading="lazy"
            className="clay-letterbox"
          />
          <h3 className="sm:col-span-2 pr-28 sm:pr-36 text-[28px] !leading-[1.05]">Drop me a letter</h3>
          {fields.map(({ id, label, type, autoComplete, width }) => (
            <div key={id} className={`flex flex-col gap-1 ${width}`}>
              <label htmlFor={id} className="text-[15px] font-bold">
                {label}
              </label>
              <input
                id={id}
                name={id}
                type={type}
                autoComplete={autoComplete}
                value={form[id]}
                onChange={handleChange}
                aria-describedby="contact-note"
                className="clay-field"
              />
            </div>
          ))}
          <div className="sm:col-span-2 flex flex-col gap-1">
            <label htmlFor="message" className="text-[15px] font-bold">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              value={form.message}
              onChange={handleChange}
              aria-describedby="contact-note"
              className="clay-field resize-y"
            />
          </div>
          <p
            id="contact-note"
            role="status"
            className={`sm:col-span-2 text-[15px] font-semibold ${note.isError ? 'text-[#8F1A14]' : ''}`}
          >
            {note.text}
          </p>
          <button
            type="submit"
            disabled={isSending}
            className="clay-button"
          >
            <img src="/island/plane.webp" alt="" width="320" height="320" />
            {isSending ? 'Sending...' : 'Send message'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
