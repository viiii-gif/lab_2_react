import { useState, useEffect } from 'react';

function ContactForm() {
  
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 5000);

    
    return () => clearTimeout(timer);
  }, []);

  
  if (!isOpen) return null;

  return (
    
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 p-4">
      <div className="bg-slate-800 p-6 rounded-2xl shadow-2xl w-full max-w-md border border-slate-700 relative">
        
        {}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-white text-2xl leading-none"
        >
          &times;
        </button>

        <h2 className="text-2xl font-bold text-blue-400 mb-4">Зворотній зв'язок</h2>

        {}
        <form action="https://formspree.io/f/xlgadlep" method="POST" className="space-y-4">
          <div>
            <label className="block text-slate-300 text-sm mb-1">Ім'я</label>
            <input type="text" name="name" required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white focus:border-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-slate-300 text-sm mb-1">Email</label>
            <input type="email" name="email" required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white focus:border-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-slate-300 text-sm mb-1">Телефон</label>
            <input type="tel" name="phone" required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white focus:border-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-slate-300 text-sm mb-1">Повідомлення</label>
            <textarea name="message" rows="3" required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white focus:border-blue-500 outline-none"></textarea>
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
            Відправити
          </button>
        </form>

      </div>
    </div>
  );
}

export default ContactForm;