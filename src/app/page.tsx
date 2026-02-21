"use client";
import { useState, useRef, useEffect } from 'react';
import { MessageCircle, Phone, MapPin, Clock, X, Send, CheckCircle, Mic, MicOff, Volume2, MessageSquare } from 'lucide-react';

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([{ id: 1, type: 'bot', text: "Hi! I'm your AI assistant." }]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const services = [
    { icon: "🔧", title: "Emergency Plumbing", price: "From $99" },
    { icon: "🔥", title: "Heating Services", price: "From $149" },
    { icon: "🚿", title: "Bathroom Plumbing", price: "From $199" },
    { icon: "💧", title: "Water Heaters", price: "From $179" },
    { icon: "🔄", title: "Drain Cleaning", price: "From $85" },
    { icon: "🔩", title: "Pipe Repair", price: "From $95" },
  ];
  const areas = ['Bronx', 'Parkchester', 'Soundview', 'Castle Hill', 'Parkchester', 'Co-op City'];

  const startListening = () => { if (!('webkitSpeechRecognition' in window)) return; const r = new (window as any).webkitSpeechRecognition(); r.continuous = false; r.lang = 'en-US'; r.onstart = () => setIsListening(true); r.onend = () => setIsListening(false); r.onresult = (e: any) => setInputText(e.results[0][0].transcript); recognitionRef.current = r; r.start(); };
  const speak = (t: string) => { if ('speechSynthesis' in window) { window.speechSynthesis.cancel(); window.speechSynthesis.speak(new SpeechSynthesisUtterance(t)); }};
  const handleSend = () => { if (!inputText.trim()) return; setMessages(p => [...p, { id: Date.now(), type: 'user', text: inputText }]); setTimeout(() => { const r = inputText.toLowerCase().includes('emergency') ? "Call (718) 828-0900 NOW!" : "Call (718) 828-0900!"; setMessages(p => [...p, { id: Date.now()+1, type: 'bot', text: r }]); speak(r); }, 500); setInputText(''); };
  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3"><div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">🔧</div><div><h1 className="text-xl font-bold">Parkchester Plumbing & Heating</h1><p className="text-xs text-emerald-200">Bronx NY Experts</p></div></div>
          <div className="flex items-center gap-3">
            <a href="https://wa.me/17188280900" className="flex items-center gap-2 bg-green-500 px-4 py-2 rounded-lg"><MessageCircle className="w-4 h-4" /><span className="hidden sm:inline">WhatsApp</span></a>
            <a href="tel:17188280900" className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg"><Phone className="w-4 h-4" /><span className="hidden sm:inline">(718) 828-0900</span></a>
            <button onClick={() => setShowBooking(true)} className="bg-orange-500 px-5 py-2 rounded-lg font-semibold">Book Now</button>
          </div>
        </div>
      </header>
      <section className="relative bg-gradient-to-br from-emerald-700 via-teal-700 to-emerald-700 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 px-4 py-1 rounded-full text-orange-200 text-sm mb-6"><Clock className="w-4 h-4" /><span>24/7 Emergency</span></div>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">Bronx's Trusted<br/><span className="text-orange-300">Plumbers</span></h2>
          <p className="text-xl text-emerald-100 mb-8">Professional plumbing & heating services. Licensed & insured.</p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => setShowBooking(true)} className="bg-orange-500 px-8 py-4 rounded-xl font-bold text-lg">Get Free Quote</button>
            <a href="tel:17188280900" className="flex items-center gap-3 bg-white/20 px-8 py-4 rounded-xl font-semibold"><Phone className="w-5 h-5" />Call Now</a>
            <a href="https://wa.me/17188280900" className="flex items-center gap-3 bg-green-500 px-8 py-4 rounded-xl font-semibold"><MessageCircle className="w-5 h-5" />WhatsApp</a>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0"><svg viewBox="0 0 1440 120" fill="none"><path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/></svg></div>
      </section>
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between"><div className="flex items-center gap-3"><Volume2 className="w-6 h-6" /><span className="font-semibold">🎤 AI Voice Assistant</span></div><a href="https://wa.me/17188280900" className="bg-green-500 px-4 py-2 rounded-lg font-semibold flex items-center gap-2"><MessageSquare className="w-4 h-4" />WhatsApp</a></div>
      </section>
      <section className="py-16 bg-gray-50"><div className="max-w-7xl mx-auto px-4"><h3 className="text-3xl font-bold text-center mb-10">Our Services</h3><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{services.map((s, i) => (<div key={i} className="bg-white rounded-xl p-6 shadow-sm"><div className="text-3xl mb-3">{s.icon}</div><h4 className="text-lg font-bold">{s.title}</h4><p className="text-orange-600 font-semibold">{s.price}</p></div>))}</div></div></section>
      <section className="py-16 bg-emerald-700 text-white"><div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12"><div><h3 className="text-3xl font-bold mb-6">Why Choose Us</h3><div className="grid grid-cols-2 gap-3">{["Licensed & Insured", "24/7 Emergency", "Free Estimates", "Upfront Pricing", "Fast Response", "Quality Work"].map((item, i) => (<div key={i} className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-orange-300" /><span>{item}</span></div>))}</div></div><div className="bg-white/10 rounded-xl p-8"><h4 className="text-xl font-bold mb-4 text-center">Get Free Quote</h4><form onSubmit={e => { e.preventDefault(); setShowBooking(true); }} className="space-y-4"><input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/20 text-white placeholder-emerald-200" /><input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/20 text-white placeholder-emerald-200" /><button className="w-full bg-orange-500 py-3 rounded-lg font-bold">Get Free Quote</button></form></div></div></div></section>
      <section className="py-12"><div className="max-w-7xl mx-auto px-4 text-center"><h3 className="text-xl font-bold mb-6">Areas We Cover</h3><div className="flex flex-wrap justify-center gap-2">{areas.map(a => (<span key={a} className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full">{a}</span>))}</div></div></section>
      <footer className="bg-gray-900 text-white py-10"><div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8"><div><h4 className="text-lg font-bold mb-3">Parkchester Plumbing</h4><p className="text-gray-400 text-sm">Professional plumbing services.</p></div><div><p className="text-gray-400 text-sm">📞 (718) 828-0900</p><p className="text-gray-400 text-sm">💬 WhatsApp</p><p className="text-gray-400 text-sm">📍 1541 Stratford Ave, Bronx, NY</p></div><div><p className="text-gray-400 text-sm">Emergency Plumbing</p><p className="text-gray-400 text-sm">Heating Services</p></div></div></footer>
      <div className="fixed bottom-6 right-6 z-50">
        {isChatOpen && (<div className="bg-white rounded-2xl shadow-2xl w-80 h-[450px] mb-4 flex flex-col"><div className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white p-4 flex justify-between"><span className="font-semibold flex items-center gap-2"><MessageCircle className="w-5 h-5" />AI Assistant</span><button onClick={() => setIsChatOpen(false)}><X className="w-5 h-5" /></button></div><div className="flex-1 overflow-y-auto p-4 space-y-3">{messages.map(m => (<div key={m.id} className={`flex ${m.type === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.type === 'user' ? 'bg-emerald-700 text-white' : 'bg-gray-100'}`}>{m.text}</div></div>))}<div ref={messagesEndRef} /></div><div className="p-3 border-t flex gap-2"><button onClick={isListening ? () => recognitionRef.current?.stop() : startListening} className={`p-2 rounded-lg ${isListening ? 'bg-red-500 text-white' : 'bg-gray-100'}`}>{isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}</button><input type="text" value={inputText} onChange={e => setInputText(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSend()} placeholder="Type or speak..." className="flex-1 px-3 py-2 border rounded-lg text-sm" /><button onClick={handleSend} className="bg-emerald-700 text-white p-2 rounded-lg"><Send className="w-5 h-5" /></button></div></div>)}
        <button onClick={() => setIsChatOpen(!isChatOpen)} className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white p-4 rounded-full shadow-lg flex items-center gap-2">{isChatOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}{!isChatOpen && <span className="font-semibold">Chat with AI</span>}</button>
      </div>
      {showBooking && (<div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"><div className="bg-white rounded-2xl max-w-md p-6 w-full"><div className="flex justify-between items-center mb-6"><h3 className="text-2xl font-bold">Book a Service</h3><button onClick={() => { setShowBooking(false); setBookingSubmitted(false); }}><X className="w-5 h-5" /></button></div>{bookingSubmitted ? (<div className="text-center py-8"><CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" /><h4 className="text-xl font-bold mb-2">Request Received!</h4></div>) : (<form onSubmit={e => { e.preventDefault(); setBookingSubmitted(true); }} className="space-y-4"><input type="text" required placeholder="Your Name" className="w-full px-4 py-2 border rounded-lg" /><input type="tel" required placeholder="Phone" className="w-full px-4 py-2 border rounded-lg" /><select required className="w-full px-4 py-2 border rounded-lg"><option value="">Select...</option><option value="emergency">Emergency</option><option value="heating">Heating</option></select><button className="w-full bg-orange-600 text-white py-3 rounded-lg font-bold">Submit</button></form>)}</div></div>)}
    </div>
  );
}
