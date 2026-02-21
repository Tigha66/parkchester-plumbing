"use client";
import { useState } from 'react';
import { MessageCircle, Phone, X, Send, CheckCircle, Mic } from 'lucide-react';

export default function Home() {
  const [chat, setChat] = useState(false);
  const [msgs, setMsgs] = useState([{t:'bot',m:'Hi! How can I help?'}]);
  const [txt, setTxt] = useState('');
  const [book, setBook] = useState(false);
  const [done, setDone] = useState(false);

  const send = () => {
    if(!txt.trim()) return;
    setMsgs(p => [...p,{t:'user',m:txt}]);
    setTimeout(() => setMsgs(p => [...p,{t:'bot',m:txt.toLowerCase().includes('emergency')?'Call (718) 828-0900 NOW!':'Call (718) 828-0900 for quote!'}])
    , 500);
    setTxt('');
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white sticky top-0 z-50 py-4">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">🔧</div>
            <div><h1 className="text-xl font-bold">Parkchester Plumbing</h1><p className="text-xs text-emerald-200">Bronx NY</p></div>
          </div>
          <div className="flex gap-3">
            <a href="https://wa.me/17188280900" className="bg-green-500 px-4 py-2 rounded-lg">WhatsApp</a>
            <a href="tel:17188280900" className="bg-white/20 px-4 py-2 rounded-lg">(718) 828-0900</a>
            <button onClick={() => setBook(true)} className="bg-orange-500 px-5 py-2 rounded-lg font-semibold">Book</button>
          </div>
        </div>
      </header>

      <section className="bg-gradient-to-br from-emerald-700 via-teal-700 to-emerald-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="inline-block bg-orange-500/20 px-4 py-1 rounded-full text-orange-200 text-sm mb-6">🕐 24/7 Emergency</div>
          <h2 className="text-5xl font-bold mb-6">Bronx's Trusted<br/><span className="text-orange-300">Plumbers</span></h2>
          <p className="text-xl text-emerald-100 mb-8">Professional plumbing & heating services.</p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => setBook(true)} className="bg-orange-500 px-8 py-4 rounded-xl font-bold">Get Free Quote</button>
            <a href="tel:17188280900" className="bg-white/20 px-8 py-4 rounded-xl font-semibold">📞 Call Now</a>
            <a href="https://wa.me/17188280900" className="bg-green-500 px-8 py-4 rounded-xl font-semibold">💬 WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <span>🎤 AI Voice Assistant</span>
          <a href="https://wa.me/17188280900" className="bg-green-500 px-4 py-2 rounded-lg">Chat on WhatsApp</a>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-10">Our Services</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[['🔧','Emergency Plumbing','$99'],['🔥','Heating Services','$149'],['🚿','Bathroom Plumbing','$199'],['💧','Water Heaters','$179'],['🔄','Drain Cleaning','$85'],['🔩','Pipe Repair','$95']].map(([i,t,p],k) => (
              <div key={k} className="bg-white rounded-xl p-6 shadow-sm text-center">
                <div className="text-4xl mb-3">{i}</div>
                <h4 className="text-lg font-bold">{t}</h4>
                <p className="text-orange-600 font-semibold">From ${p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-emerald-700 text-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
          <div><h3 className="text-3xl font-bold mb-6">Why Choose Us</h3>
            <div className="grid grid-cols-2 gap-3">{['Licensed & Insured','24/7 Emergency','Free Estimates','Upfront Pricing','Fast Response','Quality Work'].map((i,k) => (<div key={k}>✓ {i}</div>))}</div>
          </div>
          <div className="bg-white/10 rounded-xl p-8">
            <h4 className="text-xl font-bold mb-4 text-center">Get Free Quote</h4>
            <form onSubmit={e => {e.preventDefault(); setDone(true);}} className="space-y-4">
              <input type="text" placeholder="Your Name" required className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/20 text-white placeholder-emerald-200"/>
              <input type="tel" placeholder="Phone" required className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/20 text-white placeholder-emerald-200"/>
              <button className="w-full bg-orange-500 py-3 rounded-lg font-bold">Get Free Quote</button>
            </form>
          </div>
        </div>
      </section>

      <section className="py-12 text-center">
        <h3 className="text-xl font-bold mb-6">Areas We Cover</h3>
        <div className="flex flex-wrap justify-center gap-2">{['Bronx','Parkchester','Soundview','Castle Hill'].map(a => (<span key={a} className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full">{a}</span>))}</div>
      </section>

      <footer className="bg-gray-900 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div><h4 className="text-lg font-bold mb-3">Parkchester Plumbing</h4><p className="text-gray-400 text-sm">Professional plumbing services.</p></div>
          <div><p className="text-gray-400 text-sm">📞 (718) 828-0900</p><p className="text-gray-400 text-sm">📍 1541 Stratford Ave, Bronx, NY</p></div>
          <div><p className="text-gray-400 text-sm">Emergency Plumbing</p><p className="text-gray-400 text-sm">Heating Services</p></div>
        </div>
      </footer>

      <div className="fixed bottom-6 right-6 z-50">
        {chat && <div className="bg-white rounded-2xl shadow-2xl w-80 h-96 mb-4 flex flex-col">
          <div className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white p-4 flex justify-between"><span className="font-semibold">🤖 AI</span><button onClick={()=>setChat(false)}><X className="w-4 h-4"/></button></div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">{msgs.map((m,i) => <div key={i} className={`p-3 rounded-2xl text-sm ${m.t==='user'?'bg-emerald-700 text-white':'bg-gray-100'}`}>{m.m}</div>)}</div>
          <div className="p-3 border-t flex gap-2"><input value={txt} onChange={e=>setTxt(e.target.value)} onKeyPress={e=>e.key==='Enter'&&send()} placeholder="Type..." className="flex-1 px-3 py-2 border rounded-lg text-sm"/><button onClick={send} className="bg-emerald-700 text-white p-2 rounded-lg"><Send className="w-4 h-4"/></button></div>
        </div>}
        <button onClick={()=>setChat(!chat)} className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white p-4 rounded-full shadow-lg">{chat?<X className="w-6 h-6"/>:'💬'}</button>
      </div>

      {book && <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-md p-6 w-full">
          <div className="flex justify-between items-center mb-6"><h3 className="text-2xl font-bold">Book a Service</h3><button onClick={()=>{setBook(false);setDone(false);}}><X className="w-5 h-5"/></button></div>
          {done ? <div className="text-center py-8"><CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4"/><h4 className="text-xl font-bold">Request Received!</h4></div> : <form onSubmit={e=>{e.preventDefault();setDone(true);}} className="space-y-4"><input type="text" required placeholder="Your Name" className="w-full px-4 py-2 border rounded-lg"/><input type="tel" required placeholder="Phone" className="w-full px-4 py-2 border rounded-lg"/><select required className="w-full px-4 py-2 border rounded-lg"><option value="">Select service...</option><option>Emergency</option><option>Heating</option></select><button className="w-full bg-orange-600 text-white py-3 rounded-lg font-bold">Submit</button></form>}
        </div>
      </div>}
    </div>
  );
}
