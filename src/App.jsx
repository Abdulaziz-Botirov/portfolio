import React from 'react';
import { portfolio } from './data/portfolioData';
import { User, Phone, Mail, MapPin, Briefcase, GraduationCap, Github, ExternalLink } from 'lucide-react';

const App = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      {/* Hero Section */}
      <section className="py-20 px-6 max-w-5xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-4">{portfolio.personalInfo.name}</h1>
        <p className="text-2xl text-blue-400 mb-8">{portfolio.personalInfo.role}</p>
        <p className="max-w-2xl mx-auto text-slate-400 leading-relaxed italic">"{portfolio.personalInfo.bio}"</p>
        <div className="mt-10 flex justify-center gap-4">
          <a href="#contact" className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full font-medium transition-colors">Bog'lanish</a>
          <button className="border border-slate-700 hover:bg-slate-800 px-8 py-3 rounded-full font-medium transition-colors">CV Yuklash</button>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-slate-800/50 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
              <User className="text-blue-400" /> Men haqimda
            </h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              Men Botirov Abdulaziz 2012-yil Namangan Viloyati Yangiobod tumanida tug‘ilganman. 
              IT sohasiga 12 yoshimda qiziqa boshladim.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div><span className="text-slate-500">Tug'ilgan kun:</span> {portfolio.personalInfo.birthday}</div>
              <div><span className="text-slate-500">Yosh:</span> {portfolio.personalInfo.age}</div>
              <div><span className="text-slate-500">Joylashuv:</span> {portfolio.personalInfo.location}</div>
              <div><span className="text-slate-500">Daraja:</span> Junior</div>
            </div>
          </div>
          <div className="space-y-4">
             <div className="flex items-center gap-3"><Phone className="text-blue-400" /> {portfolio.personalInfo.phone}</div>
             <div className="flex items-center gap-3"><Mail className="text-blue-400" /> {portfolio.personalInfo.email}</div>
             <div className="flex items-center gap-3"><MapPin className="text-blue-400" /> {portfolio.personalInfo.location}</div>
          </div>
        </div>
      </section>

      {/* Resume */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-2"><GraduationCap className="text-blue-400" /> Ta'lim</h2>
            <div className="space-y-8 border-l-2 border-slate-700 ml-4 pl-6">
              {portfolio.education.map((edu, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[2.1rem] top-1 w-4 h-4 rounded-full bg-blue-500 border-4 border-slate-900"></div>
                  <span className="text-blue-400 text-sm font-mono">{edu.period}</span>
                  <h3 className="text-xl font-bold">{edu.title}</h3>
                  <p className="text-slate-400">{edu.desc}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Experience */}
          <div>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-2"><Briefcase className="text-blue-400" /> Tajriba</h2>
            <div className="space-y-8 border-l-2 border-slate-700 ml-4 pl-6">
              {portfolio.experience.map((exp, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[2.1rem] top-1 w-4 h-4 rounded-full bg-green-500 border-4 border-slate-900"></div>
                  <span className="text-green-400 text-sm font-mono">{exp.period}</span>
                  <h3 className="text-xl font-bold">{exp.title}</h3>
                  <p className="text-slate-400">{exp.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-20 bg-slate-800/50 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">So'nggi loyihalarim</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {portfolio.projects.map((proj, idx) => (
              <div key={idx} className="bg-slate-900 p-6 rounded-xl border border-slate-700 hover:border-blue-500 transition-colors group">
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <ExternalLink className="text-blue-400" />
                </div>
                <h3 className="text-lg font-bold mb-2">{proj}</h3>
                <p className="text-slate-400 text-sm">Demo ko'rish uchun bosing</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Bog'lanish</h2>
        <p className="text-slate-400 mb-12">Menga savollaringiz bormi? Xabarlarga tezda javob beraman.</p>
        <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
           <div className="grid grid-cols-1 gap-6 mb-8">
              <input type="text" placeholder="Ismingiz" className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <input type="email" placeholder="Email" className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <textarea placeholder="Xabaringiz" rows="4" className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
           </div>
           <button className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-lg font-bold transition-colors">Xabar yuborish</button>
        </div>
      </section>

      <footer className="py-10 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} {portfolio.personalInfo.name}. Barcha huquqlar himoyalangan.</p>
      </footer>
    </div>
  );
};

export default App;