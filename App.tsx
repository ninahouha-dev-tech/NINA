
import React, { useState } from 'react';
import { 
  Terminal, 
  FolderTree, 
  Database, 
  Code2, 
  PlayCircle, 
  ChevronRight, 
  Copy, 
  Check, 
  BookOpen,
  Settings,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { TabType, FileContent } from './types';
import { BACKEND_FILES, BACKEND_PROJECT_STRUCTURE, SQL_SCRIPT } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>(TabType.INSTALLATION);
  const [selectedFile, setSelectedFile] = useState<FileContent>(BACKEND_FILES[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderInstallation = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <section>
        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Terminal size={24} className="text-indigo-600" />
          1. Création du projet
        </h3>
        <div className="bg-slate-900 rounded-lg p-4 text-slate-300 relative group">
          <button 
            onClick={() => handleCopy('mkdir gestion-utilisateurs-api\ncd gestion-utilisateurs-api\nnpm init -y')}
            className="absolute right-4 top-4 text-slate-500 hover:text-white transition-colors"
          >
            {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
          </button>
          <pre className="text-sm">
            <code>
              {`mkdir gestion-utilisateurs-api\ncd gestion-utilisateurs-api\nnpm init -y`}
            </code>
          </pre>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Zap size={24} className="text-indigo-600" />
          2. Installation des dépendances
        </h3>
        <div className="bg-slate-900 rounded-lg p-4 text-slate-300 relative group">
          <button 
            onClick={() => handleCopy('npm install express mysql2 jsonwebtoken bcrypt dotenv\nnpm install --save-dev nodemon')}
            className="absolute right-4 top-4 text-slate-500 hover:text-white transition-colors"
          >
            {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
          </button>
          <pre className="text-sm">
            <code>
              {`npm install express mysql2 jsonwebtoken bcrypt dotenv\nnpm install --save-dev nodemon`}
            </code>
          </pre>
        </div>
      </section>

      <section className="bg-indigo-50 border border-indigo-100 rounded-xl p-6">
        <h4 className="font-semibold text-indigo-900 mb-2 flex items-center gap-2">
          <Settings size={20} />
          Configuration de démarrage
        </h4>
        <p className="text-indigo-800 text-sm mb-4">
          Modifiez votre <code>package.json</code> pour inclure le script de développement avec Nodemon.
        </p>
        <div className="bg-slate-900 rounded-lg p-4 text-slate-300 text-sm">
          <pre><code>"dev": "nodemon src/server.js"</code></pre>
        </div>
      </section>
    </div>
  );

  const renderArchitecture = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <FolderTree size={24} className="text-indigo-600" />
          Structure de dossier professionnelle
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-50 rounded-lg p-4 border font-mono text-sm">
            {BACKEND_PROJECT_STRUCTURE.map((item, idx) => (
              <div key={idx} className="mb-1">
                <div className="flex items-center gap-2 text-slate-700">
                  {item.type === 'folder' ? <FolderTree size={16} className="text-indigo-400" /> : <ChevronRight size={16} />}
                  <span>{item.name}</span>
                </div>
                {item.children && (
                  <div className="ml-6 border-l pl-4 border-slate-300 space-y-1 py-1">
                    {item.children.map((child: any, cIdx: number) => (
                      <div key={cIdx} className="flex items-center gap-2 text-slate-500">
                         <span>{typeof child === 'string' ? child : child.name}</span>
                         {child.children && <span className="text-xs text-slate-400 italic">(...)</span>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <div className="border-l-4 border-indigo-500 pl-4">
              <h5 className="font-semibold text-slate-800">Controllers</h5>
              <p className="text-sm text-slate-600">Logique métier et gestion des requêtes/réponses.</p>
            </div>
            <div className="border-l-4 border-amber-500 pl-4">
              <h5 className="font-semibold text-slate-800">Models</h5>
              <p className="text-sm text-slate-600">Interactions directes avec la base de données SQL.</p>
            </div>
            <div className="border-l-4 border-emerald-500 pl-4">
              <h5 className="font-semibold text-slate-800">Middlewares</h5>
              <p className="text-sm text-slate-600">Validation d'authentification et gestion d'erreurs.</p>
            </div>
            <div className="border-l-4 border-rose-500 pl-4">
              <h5 className="font-semibold text-slate-800">Routes</h5>
              <p className="text-sm text-slate-600">Définition des points d'entrée de l'API (endpoints).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDatabase = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Database size={24} className="text-indigo-600" />
          Script SQL de la Base de Données
        </h3>
        <p className="text-slate-600 text-sm mb-6">
          Exécutez ce script dans votre client MySQL (MySQL Workbench, phpMyAdmin, ou CLI) pour initialiser la structure.
        </p>
        <div className="bg-slate-900 rounded-lg p-6 relative">
          <button 
            onClick={() => handleCopy(SQL_SCRIPT)}
            className="absolute right-4 top-4 text-slate-500 hover:text-white transition-colors"
          >
             {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
          </button>
          <pre className="text-indigo-300 text-sm overflow-x-auto whitespace-pre-wrap">
            <code>{SQL_SCRIPT}</code>
          </pre>
        </div>
      </div>
    </div>
  );

  const renderCode = () => (
    <div className="grid grid-cols-12 gap-6 animate-in fade-in duration-500 h-[calc(100vh-250px)]">
      <div className="col-span-12 lg:col-span-4 bg-white rounded-xl shadow-sm border overflow-hidden flex flex-col">
        <div className="p-4 border-b bg-slate-50 font-semibold text-slate-700 flex items-center gap-2">
          <FolderTree size={18} /> Explorateur de fichiers
        </div>
        <div className="flex-1 overflow-y-auto p-2 custom-scrollbar">
          {BACKEND_FILES.map((file, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedFile(file)}
              className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors mb-1 ${
                selectedFile.path === file.path 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Code2 size={16} />
              <div className="flex flex-col">
                <span className="font-mono text-sm truncate">{file.path}</span>
                <span className={`text-[10px] ${selectedFile.path === file.path ? 'text-indigo-200' : 'text-slate-400'}`}>
                  {file.description.substring(0, 30)}...
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="col-span-12 lg:col-span-8 bg-slate-900 rounded-xl shadow-2xl overflow-hidden flex flex-col relative group">
        <div className="p-3 border-b border-slate-800 bg-slate-800/50 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
            <span className="w-3 h-3 rounded-full bg-rose-500"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
            <span className="ml-2">{selectedFile.path}</span>
          </div>
          <button 
            onClick={() => handleCopy(selectedFile.content)}
            className="text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-xs"
          >
            {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
            {copied ? 'Copié!' : 'Copier'}
          </button>
        </div>
        <div className="flex-1 p-6 overflow-auto custom-scrollbar bg-[#0d1117]">
          <pre className="text-slate-300 font-mono text-sm leading-relaxed">
            <code>{selectedFile.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );

  const renderTesting = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <PlayCircle size={22} className="text-emerald-500" />
            Endpoints Authentification
          </h3>
          <div className="space-y-4">
            <div className="p-3 bg-slate-50 rounded border">
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded text-[10px] font-bold uppercase mr-2">POST</span>
              <code className="text-sm font-mono text-slate-700">/api/auth/register</code>
              <p className="text-xs text-slate-500 mt-1">Inscription d'un nouvel utilisateur</p>
            </div>
            <div className="p-3 bg-slate-50 rounded border">
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded text-[10px] font-bold uppercase mr-2">POST</span>
              <code className="text-sm font-mono text-slate-700">/api/auth/login</code>
              <p className="text-xs text-slate-500 mt-1">Connexion et obtention du JWT</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <ShieldCheck size={22} className="text-amber-500" />
            Endpoints Utilisateurs (Protégés)
          </h3>
          <div className="space-y-4">
            <div className="p-3 bg-slate-50 rounded border">
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-[10px] font-bold uppercase mr-2">GET</span>
              <code className="text-sm font-mono text-slate-700">/api/users</code>
              <p className="text-xs text-slate-500 mt-1">Liste tous les utilisateurs</p>
            </div>
            <div className="p-3 bg-slate-50 rounded border">
              <span className="px-2 py-0.5 bg-amber-100 text-amber-700 rounded text-[10px] font-bold uppercase mr-2">PUT</span>
              <code className="text-sm font-mono text-slate-700">/api/users/:id</code>
              <p className="text-xs text-slate-500 mt-1">Mise à jour d'un profil</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl p-8 text-slate-300">
        <h4 className="text-white font-bold mb-4 flex items-center gap-2">
           <Terminal size={18} className="text-indigo-400" />
           Exemple de Header pour les routes protégées
        </h4>
        <div className="bg-slate-800 rounded p-4 font-mono text-sm border border-slate-700">
          Authorization: Bearer {'<votre_token_jwt>'}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b px-8 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <Terminal size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 leading-tight">User Management API Architect</h1>
            <p className="text-xs text-slate-500">Node.js + Express + MySQL + JWT</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Expert Level Prompt Ready
          </span>
          <button className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors shadow-sm">
            Exporter le projet
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden">
        {/* Navigation Sidebar */}
        <nav className="w-64 bg-white border-r p-6 flex flex-col gap-2 shrink-0 overflow-y-auto">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-2">Navigation</div>
          
          <button 
            onClick={() => setActiveTab(TabType.INSTALLATION)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === TabType.INSTALLATION ? 'bg-indigo-50 text-indigo-700 border border-indigo-100 font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Zap size={18} /> Installation
          </button>
          
          <button 
            onClick={() => setActiveTab(TabType.ARCHITECTURE)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === TabType.ARCHITECTURE ? 'bg-indigo-50 text-indigo-700 border border-indigo-100 font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <BookOpen size={18} /> Architecture
          </button>
          
          <button 
            onClick={() => setActiveTab(TabType.DATABASE)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === TabType.DATABASE ? 'bg-indigo-50 text-indigo-700 border border-indigo-100 font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Database size={18} /> Base de données
          </button>
          
          <button 
            onClick={() => setActiveTab(TabType.CODE)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === TabType.CODE ? 'bg-indigo-50 text-indigo-700 border border-indigo-100 font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Code2 size={18} /> Code Source
          </button>
          
          <button 
            onClick={() => setActiveTab(TabType.TESTING)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === TabType.TESTING ? 'bg-indigo-50 text-indigo-700 border border-indigo-100 font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <PlayCircle size={18} /> Documentation API
          </button>

          <div className="mt-auto pt-6 border-t">
            <div className="bg-slate-50 rounded-xl p-4 border text-[10px] text-slate-500 leading-relaxed">
              <p className="font-bold text-slate-700 mb-1">Résumé technique</p>
              <ul className="space-y-1 list-disc pl-3">
                <li>Auth: JWT & Bcrypt</li>
                <li>DB: MySQL (mysql2/promise)</li>
                <li>Validation: Custom regex/checks</li>
                <li>Structure: MVC pattern</li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Viewport */}
        <section className="flex-1 p-8 overflow-y-auto bg-slate-50/50 custom-scrollbar relative">
          <div className="max-w-6xl mx-auto pb-12">
            <div className="mb-8">
              <h2 className="text-3xl font-extrabold text-slate-800 capitalize tracking-tight">
                {activeTab === TabType.CODE ? 'Implémentation des fichiers' : activeTab.replace('_', ' ')}
              </h2>
              <p className="text-slate-500 mt-2">Suivez ce guide pour mettre en place votre API professionnelle.</p>
            </div>

            {activeTab === TabType.INSTALLATION && renderInstallation()}
            {activeTab === TabType.ARCHITECTURE && renderArchitecture()}
            {activeTab === TabType.DATABASE && renderDatabase()}
            {activeTab === TabType.CODE && renderCode()}
            {activeTab === TabType.TESTING && renderTesting()}
          </div>
        </section>
      </main>
      
      {/* Toast Overlay for Copies */}
      {copied && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-bounce">
          <Check size={20} className="text-emerald-400" />
          <span className="text-sm font-medium">Copié dans le presse-papier !</span>
        </div>
      )}
    </div>
  );
};

export default App;
