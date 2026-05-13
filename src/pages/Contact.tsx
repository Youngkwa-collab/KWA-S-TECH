import { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'General Inquiry', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [msgSent, setMsgSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setMsgSent(true);
      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
      setTimeout(() => setMsgSent(false), 5000);
    }, 1500);
  };

  return (
    <div className="bg-primary min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-accent/5 grid-bg opacity-30"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 blur-[200px] rounded-full"></div>
        <div className="relative z-10 text-center px-4">
           <h1 className="text-5xl md:text-8xl font-display font-black tracking-tighter mb-6 leading-none">Get In <span className="text-accent underline underline-offset-8 decoration-accent/20">Touch.</span></h1>
           <p className="text-text-muted text-lg max-w-lg mx-auto">Have a question about a product or order? Our tech experts are ready to assist you.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-20 relative z-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="glass p-10 rounded-[40px] space-y-10 border-l-4 border-accent h-full">
               <div className="space-y-2">
                  <h3 className="text-2xl font-display font-bold">Main Headquarters</h3>
                  <p className="text-text-muted text-sm leading-relaxed">Visit our Sandton showroom to experience the gear in person.</p>
               </div>

               <div className="grid grid-cols-1 gap-8">
                  {[
                    { icon: MapPin, title: 'Loaction', val: 'Shop 4, Tech Park Mall, Sandton, Johannesburg, 2196' },
                    { icon: Phone, title: 'Call Us', val: '+27 10 123 4567' },
                    { icon: Mail, title: 'Email', val: 'hello@kwastech.co.za' },
                    { icon: Clock, title: 'Hours', val: 'Mon–Fri 8am–6pm | Sat 9am–4pm' }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-6 group">
                       <div className="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-primary transition-all duration-500">
                          <item.icon className="w-6 h-6" />
                       </div>
                       <div>
                          <h4 className="text-[10px] font-black tracking-widest text-text-muted uppercase mb-1">{item.title}</h4>
                          <p className="text-white font-medium">{item.val}</p>
                       </div>
                    </div>
                  ))}
               </div>

               <div className="pt-8 border-t border-white/5">
                  <button className="w-full bg-[#25D366] text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-4 hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(37,211,102,0.2)]">
                     <MessageCircle className="w-6 h-6 fill-current" />
                     Chat on WhatsApp
                  </button>
               </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
             <div className="glass p-10 md:p-12 rounded-[40px]">
                <h3 className="text-3xl font-display font-bold mb-10">Send a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-8">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                         <label className="text-[10px] font-black tracking-widest text-text-muted uppercase ml-2">Full Name</label>
                         <input 
                           required
                           type="text" 
                           placeholder="John Doe"
                           value={formData.name}
                           onChange={(e) => setFormData({...formData, name: e.target.value})}
                           className="bg-primary/50 border border-white/10 rounded-2xl px-6 py-4 w-full focus:outline-none focus:border-accent/50 text-sm"
                         />
                      </div>
                      <div className="space-y-3">
                         <label className="text-[10px] font-black tracking-widest text-text-muted uppercase ml-2">Email Address</label>
                         <input 
                           required
                           type="email" 
                           placeholder="john@example.com"
                           value={formData.email}
                           onChange={(e) => setFormData({...formData, email: e.target.value})}
                           className="bg-primary/50 border border-white/10 rounded-2xl px-6 py-4 w-full focus:outline-none focus:border-accent/50 text-sm"
                         />
                      </div>
                   </div>

                   <div className="space-y-3">
                      <label className="text-[10px] font-black tracking-widest text-text-muted uppercase ml-2">Subject</label>
                      <select 
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        className="bg-primary/50 border border-white/10 rounded-2xl px-6 py-4 w-full focus:outline-none focus:border-accent/50 text-sm appearance-none cursor-pointer"
                      >
                         <option>General Inquiry</option>
                         <option>Order Support</option>
                         <option>Bulk/Business Inquiry</option>
                         <option>Warranty Request</option>
                      </select>
                   </div>

                   <div className="space-y-3">
                      <label className="text-[10px] font-black tracking-widest text-text-muted uppercase ml-2">Message</label>
                      <textarea 
                        required
                        rows={6}
                        placeholder="How can we help you?"
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="bg-primary/50 border border-white/10 rounded-2xl px-6 py-4 w-full focus:outline-none focus:border-accent/50 text-sm resize-none"
                      ></textarea>
                   </div>

                   <button 
                     disabled={isSubmitting}
                     className="bg-accent text-primary px-12 py-5 rounded-full font-black text-lg flex items-center justify-center gap-4 hover:scale-105 active:scale-95 transition-all w-full disabled:opacity-50 disabled:scale-100"
                   >
                     {isSubmitting ? 'Transmitting...' : msgSent ? '✅ Transmission Received' : 'Send Message'}
                     {!isSubmitting && !msgSent && <Send className="w-5 h-5" />}
                   </button>
                </form>
             </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8">
         <div className="rounded-[40px] overflow-hidden grayscale contrast-125 brightness-75 hover:grayscale-0 transition-all duration-1000 h-[500px] relative border border-white/10">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114620.67759881774!2d27.9942691!3d-26.1001407!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e95733f3a8b948b%3A0x64369a4892c57f72!2sSandton%2C%20South%20Africa!5e0!3m2!1sen!2sus!4v1652874123456!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute top-8 left-8 glass px-6 py-2 rounded-full text-xs font-bold tracking-widest text-accent uppercase pointer-events-none">
               Kwa's Tech Sandton Showroom
            </div>
         </div>
      </section>
    </div>
  );
}
