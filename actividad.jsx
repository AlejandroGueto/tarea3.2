// --- IMPORTACIONES DESDE GLOBALES (Adaptado para HTML sin Node.js) ---
    const { useState } = React;
    
    // --- COMPONENTES DE ICONOS (FontAwesome Wrapper) ---
    const Icon = ({ name, size = 24, className = '' }) => (
      <i className={`${name} ${className}`} style={{ fontSize: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size, height: size }}></i>
    );
    const BookOpen = (p) => <Icon name="fa-solid fa-book-open" {...p} />
    const AlertCircle = (p) => <Icon name="fa-solid fa-circle-exclamation" {...p} />
    const Eye = (p) => <Icon name="fa-solid fa-eye" {...p} />
    const Info = (p) => <Icon name="fa-solid fa-circle-info" {...p} />
    const ChevronRight = (p) => <Icon name="fa-solid fa-chevron-right" {...p} />
    const Check = (p) => <Icon name="fa-solid fa-check" {...p} />
    const X = (p) => <Icon name="fa-solid fa-xmark" {...p} />
    const Award = (p) => <Icon name="fa-solid fa-award" {...p} />
    const Sparkles = (p) => <Icon name="fa-solid fa-wand-magic-sparkles" {...p} />
    const Layers = (p) => <Icon name="fa-solid fa-layer-group" {...p} />
    const ListChecks = (p) => <Icon name="fa-solid fa-list-check" {...p} />
    const History = (p) => <Icon name="fa-solid fa-clock-rotate-left" {...p} />
    const ToggleLeft = (p) => <Icon name="fa-solid fa-toggle-off" {...p} />
    const ToggleRight = (p) => <Icon name="fa-solid fa-toggle-on" {...p} />
    const BrainCircuit = (p) => <Icon name="fa-solid fa-brain" {...p} />
    const CheckCircle = (p) => <Icon name="fa-solid fa-circle-check" {...p} />

    // --- DATA ---
    const quizQuestions = [
      { id: 1, q: '¿Qué poeta latino es el autor de la "Eneida", la gran epopeya escrita para glorificar los orígenes de Roma?', options: ['Ovidio', 'Horacio', 'Virgilio', 'Catulo'], correct: 2, exp: 'Virgilio compuso la Eneida por encargo del emperador Augusto para vincular el origen de Roma (a través de Eneas) con los dioses y Troya.' },
      { id: 2, q: 'Según la leyenda, ¿quién fue el primer rey de Roma tras asesinar a su hermano?', options: ['Numa Pompilio', 'Rómulo', 'Remo', 'Tarquinio el Soberbio'], correct: 1, exp: 'Rómulo asesinó a su hermano Remo tras una disputa sobre la colina en la que fundar la ciudad y los presagios divinos.' },
      { id: 3, q: '¿Cuál de estos autores es el máximo representante de la oratoria romana y autor de las "Catilinarias"?', options: ['Julio César', 'Cicerón', 'Séneca', 'Tácito'], correct: 1, exp: 'Cicerón descubrió y desbarató la conjura de Catilina durante su consulado, pronunciando sus famosos discursos, las Catilinarias.' },
      { id: 4, q: '¿Qué nombre recibían las guerras que enfrentaron a Roma contra Cartago por el dominio del Mediterráneo?', options: ['Guerras Púnicas', 'Guerras Médicas', 'Guerras Gálicas', 'Guerras Macedónicas'], correct: 0, exp: 'Fueron tres guerras. Los romanos llamaban "puni" a los cartagineses (fenicios).' },
      { id: 5, q: 'En la mitología romana, ¿cuál es el equivalente de la diosa griega Atenea?', options: ['Venus', 'Diana', 'Juno', 'Minerva'], correct: 3, exp: 'Minerva es la diosa de la sabiduría, las artes, la estrategia militar y protectora de Roma.' },
      { id: 6, q: '¿Qué famosa obra de Ovidio recopila más de 250 mitos griegos y romanos que terminan en una transformación?', options: ['El Arte de Amar', 'Las Metamorfosis', 'Tristes', 'Fastos'], correct: 1, exp: 'Las Metamorfosis es una obra clave para conocer la mitología clásica, desde la creación del mundo hasta la deificación de Julio César.' },
      { id: 7, q: '¿Qué victoria naval abrió a Octavio el camino al poder en solitario?', options: ['El asesinato de Julio César', 'La victoria de Octavio en la batalla de Accio', 'La destrucción de Cartago', 'La invasión de los galos'], correct: 1, exp: 'Octavio venció a Marco Antonio y Cleopatra en Accio en el 31 a. C. En el 27 a. C. recibió el título de Augusto, fecha convencional del inicio del Principado.' },
      { id: 8, q: 'En la sociedad romana republicana, ¿cómo se llamaba a la clase social formada por los descendientes de las primeras familias fundadoras?', options: ['Plebeyos', 'Libertos', 'Patricios', 'Équites'], correct: 2, exp: 'Los patricios (de "patres") conformaban la aristocracia originaria que acaparaba los cargos políticos y religiosos.' },
      { id: 9, q: '¿A qué género literario pertenecen Plauto y Terencio?', options: ['Épica', 'Historiografía', 'Comedia (Teatro)', 'Poesía lírica'], correct: 2, exp: 'Ambos son los mayores representantes de la comedia palliata (comedia de tema y ambientación griega) en Roma.' },
      { id: 10, q: '¿Qué ciudad fue sepultada por la erupción del volcán Vesubio en el año 79 d.C.?', options: ['Ostia', 'Pompeya', 'Capua', 'Siracusa'], correct: 1, exp: 'Pompeya, junto con Herculano y Estabia, quedó fosilizada bajo las cenizas, conservando una radiografía exacta de la vida romana.' },
      { id: 11, q: '¿Qué poeta lírico romano cantó su amor por una mujer a la que llamó "Lesbia"?', options: ['Catulo', 'Tibulo', 'Propercio', 'Marcial'], correct: 0, exp: 'Catulo le dedicó apasionados y amargos poemas a "Lesbia" (pseudónimo de Clodia), influenciado por la poetisa griega Safo de Lesbos.' },
      { id: 12, q: '¿Qué significa el famoso tópico literario "Carpe diem", acuñado por Horacio?', options: ['Recuerda que morirás', 'Aprovecha el día', 'El lugar ameno', '¿Dónde están?'], correct: 1, exp: 'Textualmente "Cosecha el día". Es una invitación a disfrutar el momento presente ante la fugacidad de la vida.' },
      { id: 13, q: 'En el cursus honorum, ¿cuál era la magistratura más alta de la República?', options: ['Pretor', 'Cuestor', 'Cónsul', 'Edil'], correct: 2, exp: 'Los cónsules eran los jefes de estado y comandaban el ejército. Eran dos para evitar tiranías y tenían poder de veto mutuo.' },
      { id: 14, q: '¿Qué emperador acordó con Licinio la tolerancia religiosa en Milán en el año 313 d. C.?', options: ['Nerón', 'Trajano', 'Constantino I', 'Teodosio I'], correct: 2, exp: 'El acuerdo de Constantino y Licinio reconocía la libertad de culto e incluía la devolución de bienes a las comunidades cristianas.' },
      { id: 15, q: '¿Cómo se denominaban los baños públicos en la antigua Roma?', options: ['Basílicas', 'Termas', 'Foros', 'Anfiteatros'], correct: 1, exp: 'Las termas eran complejos de ocio, higiene y negocios. Incluían salas de diferentes temperaturas: frigidarium, tepidarium, caldarium.' },
      { id: 16, q: '¿Qué historiador romano escribió la obra "Ab urbe condita"?', options: ['Tito Livio', 'Suetonio', 'Salustio', 'Tácito'], correct: 0, exp: 'Tito Livio narró la historia "Desde la fundación de la ciudad" en 142 libros, ensalzando las virtudes tradicionales romanas.' },
      { id: 17, q: 'En la mitología, ¿quién era el dios romano del inframundo y los muertos?', options: ['Neptuno', 'Baco', 'Plutón', 'Marte'], correct: 2, exp: 'Plutón (equivalente al Hades griego) gobernaba el reino de los muertos junto a su esposa Proserpina.' },
      { id: 18, q: '¿En qué año se produjo la caída del Imperio Romano de Occidente?', options: ['395 d.C.', '476 d.C.', '711 d.C.', '1453 d.C.'], correct: 1, exp: 'En el 476 d.C., el jefe bárbaro Odoacro depuso al último emperador de Occidente, Rómulo Augústulo.' },
      { id: 19, q: '¿Cuál era la función principal de los anfiteatros romanos, como el Coliseo?', options: ['Representaciones teatrales', 'Carreras de carros', 'Luchas de gladiadores (munera) y fieras (venationes)', 'Asambleas políticas'], correct: 2, exp: 'A diferencia del teatro (semicircular) y el circo (alargado), el anfiteatro (ovalado) se usaba para espectáculos sangrientos.' },
      { id: 20, q: '¿Qué filósofo cordobés, tutor de Nerón, es el máximo representante del estoicismo romano?', options: ['Marco Aurelio', 'Séneca', 'Epicteto', 'Quintiliano'], correct: 1, exp: 'Lucio Anneo Séneca fue un prolífico escritor de tratados morales, epístolas y tragedias, promoviendo la ataraxia (tranquilidad del alma).' }
    ];

    // --- COMPONENTS ---

    // Componente Core: Separador de Raíz y Desinencia
    const LWord = ({ r, e, showDes }) => {
      if (!showDes) return <span className="font-serif text-[1.05rem]">{r}{e}</span>;
      
      return (
        <span className="font-serif text-[1.05rem] inline-flex items-center">
          <span className="text-slate-700">{r}</span>
          {e && (
            <span className="text-rose-600 font-bold bg-rose-100/60 rounded px-1 ml-[1px] border-b-2 border-rose-400 transform hover:scale-110 transition-transform cursor-help" title={`Desinencia: -${e}`}>
              -{e}
            </span>
          )}
        </span>
      );
    };

    const TeacherNote = ({ title, children }) => (
      <div className="bg-blue-50/80 backdrop-blur-sm border-l-4 border-blue-500 p-5 my-5 rounded-r-xl shadow-sm">
        <div className="flex items-center gap-2 text-blue-800 font-bold mb-2">
          <BrainCircuit size={22} className="text-blue-600" />
          <h4 className="text-lg">{title}</h4>
        </div>
        <div className="text-blue-900 text-sm leading-relaxed">
          {children}
        </div>
      </div>
    );

    const PremiumTip = ({ title, text }) => (
      <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 p-4 rounded-xl my-4 flex gap-4 items-start shadow-sm">
        <Sparkles size={24} className="text-amber-500 shrink-0 mt-1" />
        <div>
          <h4 className="font-bold text-amber-900 mb-1">{title}</h4>
          <p className="text-amber-800 text-sm">{text}</p>
        </div>
      </div>
    );

    const RevealBlock = ({ title, defaultOpen = false, children }) => {
      const [isOpen, setIsOpen] = useState(defaultOpen);
      return (
        <div className="border border-slate-200/60 rounded-xl overflow-hidden my-6 bg-white shadow-sm hover:shadow-md transition-all">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="w-full flex justify-between items-center p-5 bg-gradient-to-r from-slate-50 to-white hover:from-indigo-50 hover:to-white text-slate-700 font-bold transition-all"
          >
            <span className="flex items-center gap-3">
              {isOpen ? <Eye className="text-indigo-600" size={22}/> : <Eye className="text-slate-400" size={22}/>}
              {title}
            </span>
            <ChevronRight size={22} className={`transform transition-transform duration-300 ${isOpen ? 'rotate-90 text-indigo-500' : 'text-slate-400'}`} />
          </button>
          {isOpen && (
            <div className="p-6 border-t border-slate-100 animate-in fade-in slide-in-from-top-2 duration-300 bg-white">
              {children}
            </div>
          )}
        </div>
      );
    };

    // --- MAIN APP ---

    function App() {
      const [activeTab, setActiveTab] = useState('teoria');
      const [showDesinencias, setShowDesinencias] = useState(false);
      
      // Quiz State
      const [quizState, setQuizState] = useState(quizQuestions.map(() => null));
      const quizScore = quizState.filter(answer => answer?.isCorrect).length;

      const handleQuizAnswer = (qIndex, oIndex) => {
        if (quizState[qIndex] !== null) return;
        const isCorrect = quizQuestions[qIndex].correct === oIndex;
        
        const newState = [...quizState];
        newState[qIndex] = { selected: oIndex, isCorrect };
        setQuizState(newState);
      };

      return (
        <div className="min-h-screen bg-[#f8fafc] p-4 md:p-8 font-sans text-slate-800 selection:bg-indigo-200 selection:text-indigo-900">
          <div className="max-w-5xl mx-auto space-y-6">
            
            {/* HEADER & TOOLBAR */}
            <header className="bg-white rounded-3xl shadow-xl shadow-indigo-100/50 p-8 border-t-[10px] border-indigo-600 relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-5">
                <BookOpen size={250} />
              </div>
              
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                  <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight mb-2">Resolución: Tarea 3.2</h1>
                  <h2 className="text-lg text-indigo-600 font-semibold flex items-center gap-2">
                    <BookOpen size={20} /> Latín I - 1º Bachillerato Semipresencial
                  </h2><ag-cuaderno compacto="si"></ag-cuaderno>
                </div>
                
                {/* PREMIUM TOOL: DESINENCIA TOGGLE */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center gap-4 shadow-inner">
                  <div>
                    <div className="text-sm font-bold text-slate-700 flex items-center gap-1">
                      <Sparkles size={14} className="text-rose-500" /> Rayos X (Desinencias)
                    </div>
                    <div className="text-xs text-slate-500">Separa la raíz de su terminación</div>
                  </div>
                  <button 
                    onClick={() => setShowDesinencias(!showDesinencias)}
                    className={`transition-colors p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${showDesinencias ? 'text-rose-600' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    {showDesinencias ? <ToggleRight size={40} className="text-rose-600" /> : <ToggleLeft size={40} />}
                  </button>
                </div>
              </div>

              {/* TABS NAVIGATION */}
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-slate-100">
                {[
                  { id: 'teoria', icon: Layers, label: '1. Teoría Gramatical' },
                  { id: 'practica', icon: ListChecks, label: '2. Declinaciones' },
                  { id: 'verbos', icon: History, label: '3-4. Verbos' },
                  { id: 'cultura', icon: Award, label: '5. Cultura Clásica' },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold transition-all duration-300 ${
                      activeTab === tab.id 
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-105' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-800'
                    }`}
                  >
                    <tab.icon size={18} /> {tab.label}
                  </button>
                ))}
              </div>
            </header>

            {/* TAB CONTENT: TEORÍA */}
            {activeTab === 'teoria' && (
              <section className="bg-white rounded-3xl shadow-lg p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-2xl font-bold text-indigo-900 border-b-2 border-indigo-100 pb-3 mb-6 flex items-center gap-2">
                  <Layers className="text-indigo-500"/> Morfología Nominal y Pronominal
                </h3>
                
                <PremiumTip 
                  title="Truco Nemotécnico: El Genitivo es el DNI de la palabra"
                  text="Nunca intentes adivinar la declinación por el Nominativo (la primera palabra del enunciado). Fíjate SIEMPRE en la terminación de la segunda palabra (el Genitivo). Es el código de barras que te dirá a qué grupo pertenece."
                />

                <RevealBlock title="1.1 Resumen de Declinaciones en Latín" defaultOpen={true}>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-indigo-50/50">
                          <th className="p-4 border-b border-r text-indigo-900 font-bold">Declinación</th>
                          <th className="p-4 border-b border-r text-indigo-900 font-bold">Genitivo Sing.</th>
                          <th className="p-4 border-b border-r text-indigo-900 font-bold">Subtipos Principales</th>
                          <th className="p-4 border-b text-indigo-900 font-bold">Ejemplo Analizado</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="p-4 border-b border-r font-bold text-slate-700">Primera</td>
                          <td className="p-4 border-b border-r"><span className="bg-rose-100 text-rose-800 font-bold px-3 py-1 rounded-full">-ae</span></td>
                          <td className="p-4 border-b border-r text-slate-600">Femeninos (y oficios masculinos)</td>
                          <td className="p-4 border-b"><LWord r="ros" e="a" showDes={showDesinencias}/>, <LWord r="ros" e="ae" showDes={showDesinencias}/> (f)</td>
                        </tr>
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="p-4 border-b border-r font-bold text-slate-700">Segunda</td>
                          <td className="p-4 border-b border-r"><span className="bg-rose-100 text-rose-800 font-bold px-3 py-1 rounded-full">-i</span></td>
                          <td className="p-4 border-b border-r text-slate-600">Masculinos (-us, -er, -ir) y Neutros (-um)</td>
                          <td className="p-4 border-b"><LWord r="domin" e="us" showDes={showDesinencias}/>, <LWord r="domin" e="i" showDes={showDesinencias}/> (m)</td>
                        </tr>
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="p-4 border-b border-r font-bold text-slate-700">Tercera</td>
                          <td className="p-4 border-b border-r"><span className="bg-rose-100 text-rose-800 font-bold px-3 py-1 rounded-full">-is</span></td>
                          <td className="p-4 border-b border-r text-slate-600">Temas en Consonante y Temas en -i</td>
                          <td className="p-4 border-b"><LWord r="consul" e="" showDes={showDesinencias}/>, <LWord r="consul" e="is" showDes={showDesinencias}/> (m)</td>
                        </tr>
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="p-4 border-b border-r font-bold text-slate-700">Cuarta</td>
                          <td className="p-4 border-b border-r"><span className="bg-rose-100 text-rose-800 font-bold px-3 py-1 rounded-full">-us</span></td>
                          <td className="p-4 border-b border-r text-slate-600">Masculinos (-us) y Neutros (-u)</td>
                          <td className="p-4 border-b"><LWord r="man" e="us" showDes={showDesinencias}/>, <LWord r="man" e="us" showDes={showDesinencias}/> (f)</td>
                        </tr>
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="p-4 border-r font-bold text-slate-700">Quinta</td>
                          <td className="p-4 border-r"><span className="bg-rose-100 text-rose-800 font-bold px-3 py-1 rounded-full">-ei</span></td>
                          <td className="p-4 border-r text-slate-600">Femeninos (temas en -e)</td>
                          <td className="p-4"><LWord r="di" e="es" showDes={showDesinencias}/>, <LWord r="di" e="ei" showDes={showDesinencias}/> (m/f)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </RevealBlock>

                {/* --- DECLINACIONES EXPANDIDAS CON VÍDEOS Y EJEMPLOS --- */}
                <RevealBlock title="Análisis Profundo: 1ª Declinación">
                  <div className="grid lg:grid-cols-2 gap-6 items-start">
                    <div>
                      <p className="mb-4 text-sm text-slate-700 leading-relaxed">
                        La <strong>primera declinación</strong> está formada por temas cuya vocal final es la <strong>-a</strong>. 
                        La inmensa mayoría de sus palabras son <strong>femeninas</strong>. Sin embargo, existen excepciones <strong>masculinas</strong> referidas a oficios tradicionalmente de hombres (campesino, marinero, poeta).
                      </p>
                      
                      <div className="bg-rose-50 border border-rose-200 rounded-lg p-3 mb-4">
                        <h5 className="font-bold text-rose-900 text-sm mb-2"><Icon name="fa-solid fa-list" size={14} /> Ejemplos Frecuentes</h5>
                        <ul className="text-sm text-rose-800 space-y-1 font-serif">
                          <li>• <LWord r="ros" e="a" showDes={showDesinencias}/>, <LWord r="ros" e="ae" showDes={showDesinencias}/> (f) - rosa</li>
                          <li>• <LWord r="puell" e="a" showDes={showDesinencias}/>, <LWord r="puell" e="ae" showDes={showDesinencias}/> (f) - niña</li>
                          <li>• <LWord r="agricol" e="a" showDes={showDesinencias}/>, <LWord r="agricol" e="ae" showDes={showDesinencias}/> (m) - campesino</li>
                        </ul>
                      </div>

                      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mb-4">
                        <table className="w-full text-center border-collapse text-sm">
                          <thead>
                            <tr className="bg-rose-100 border-b"><th className="p-2 text-rose-900 font-bold">CASO</th><th className="p-2 text-rose-900 font-bold">SINGULAR</th><th className="p-2 text-rose-900 font-bold">PLURAL</th></tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-2">Nominativo</td><td><LWord r="ros" e="a" showDes={showDesinencias}/></td><td><LWord r="ros" e="ae" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-2">Vocativo</td><td><LWord r="ros" e="a" showDes={showDesinencias}/></td><td><LWord r="ros" e="ae" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-2">Acusativo</td><td><LWord r="ros" e="am" showDes={showDesinencias}/></td><td><LWord r="ros" e="as" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-2">Genitivo</td><td><LWord r="ros" e="ae" showDes={showDesinencias}/></td><td><LWord r="ros" e="arum" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-2">Dativo</td><td><LWord r="ros" e="ae" showDes={showDesinencias}/></td><td><LWord r="ros" e="is" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-2">Ablativo</td><td><LWord r="ros" e="a" showDes={showDesinencias}/></td><td><LWord r="ros" e="is" showDes={showDesinencias}/></td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="rounded-xl overflow-hidden shadow-md border border-slate-200 bg-slate-800 p-1">
                      <div className="aspect-video w-full rounded-lg overflow-hidden">
                        <iframe src="https://www.youtube.com/embed/bNIK3-37LMg" title="1ª Declinación" className="w-full h-full" frameBorder="0" allowFullScreen></iframe>
                      </div>
                    </div>
                  </div>
                </RevealBlock>

                <RevealBlock title="Análisis Profundo: 2ª Declinación">
                  <div className="grid lg:grid-cols-2 gap-6 items-start">
                    <div>
                      <p className="mb-4 text-sm text-slate-700 leading-relaxed">
                        La <strong>segunda declinación</strong> comprende los temas en <strong>-o / -e</strong>.
                        Incluye palabras <strong>masculinas</strong> (terminadas en <em>-us, -er, -ir</em>) y <strong>neutras</strong> (terminadas en <em>-um</em>). 
                        Las palabras terminadas en <em>-er</em> pueden conservar la 'e' en toda la flexión (<em>puer, pueri</em>) o perderla desde el acusativo (<em>ager, agri</em>).
                      </p>

                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                        <h5 className="font-bold text-blue-900 text-sm mb-2"><Icon name="fa-solid fa-list" size={14} /> Ejemplos Frecuentes</h5>
                        <ul className="text-sm text-blue-800 space-y-1 font-serif">
                          <li>• <span className="font-sans font-bold text-xs bg-blue-200 px-1 rounded">en -us</span> <LWord r="domin" e="us" showDes={showDesinencias}/>, <LWord r="domin" e="i" showDes={showDesinencias}/> (m) - señor</li>
                          <li>• <span className="font-sans font-bold text-xs bg-blue-200 px-1 rounded">en -er</span> <LWord r="ager" e="" showDes={showDesinencias}/>, <LWord r="agr" e="i" showDes={showDesinencias}/> (m) - campo</li>
                          <li>• <span className="font-sans font-bold text-xs bg-blue-200 px-1 rounded">en -er</span> <LWord r="puer" e="" showDes={showDesinencias}/>, <LWord r="puer" e="i" showDes={showDesinencias}/> (m) - niño</li>
                          <li>• <span className="font-sans font-bold text-xs bg-blue-200 px-1 rounded">en -ir</span> <LWord r="vir" e="" showDes={showDesinencias}/>, <LWord r="vir" e="i" showDes={showDesinencias}/> (m) - hombre</li>
                          <li>• <span className="font-sans font-bold text-xs bg-blue-200 px-1 rounded">Neutro</span> <LWord r="templ" e="um" showDes={showDesinencias}/>, <LWord r="templ" e="i" showDes={showDesinencias}/> (n) - templo</li>
                        </ul>
                      </div>

                      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mb-4">
                        <table className="w-full text-center border-collapse text-sm">
                          <thead>
                            <tr className="bg-blue-100 border-b">
                              <th className="p-2 text-blue-900 font-bold">CASO</th>
                              <th className="p-2 text-blue-900 font-bold" colSpan="2">MASC (dominus)</th>
                              <th className="p-2 text-blue-900 font-bold" colSpan="2">NEUTRO (templum)</th>
                            </tr>
                            <tr className="bg-blue-50/50 border-b text-xs text-blue-800">
                              <th></th><th>Singular</th><th>Plural</th><th>Singular</th><th>Plural</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Nom</td><td><LWord r="domin" e="us" showDes={showDesinencias}/></td><td><LWord r="domin" e="i" showDes={showDesinencias}/></td><td><LWord r="templ" e="um" showDes={showDesinencias}/></td><td className="text-purple-700 font-bold"><LWord r="templ" e="a" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Voc</td><td><LWord r="domin" e="e" showDes={showDesinencias}/></td><td><LWord r="domin" e="i" showDes={showDesinencias}/></td><td><LWord r="templ" e="um" showDes={showDesinencias}/></td><td className="text-purple-700 font-bold"><LWord r="templ" e="a" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Acu</td><td><LWord r="domin" e="um" showDes={showDesinencias}/></td><td><LWord r="domin" e="os" showDes={showDesinencias}/></td><td><LWord r="templ" e="um" showDes={showDesinencias}/></td><td className="text-purple-700 font-bold"><LWord r="templ" e="a" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Gen</td><td><LWord r="domin" e="i" showDes={showDesinencias}/></td><td><LWord r="domin" e="orum" showDes={showDesinencias}/></td><td><LWord r="templ" e="i" showDes={showDesinencias}/></td><td><LWord r="templ" e="orum" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Dat</td><td><LWord r="domin" e="o" showDes={showDesinencias}/></td><td><LWord r="domin" e="is" showDes={showDesinencias}/></td><td><LWord r="templ" e="o" showDes={showDesinencias}/></td><td><LWord r="templ" e="is" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Abl</td><td><LWord r="domin" e="o" showDes={showDesinencias}/></td><td><LWord r="domin" e="is" showDes={showDesinencias}/></td><td><LWord r="templ" e="o" showDes={showDesinencias}/></td><td><LWord r="templ" e="is" showDes={showDesinencias}/></td></tr>
                          </tbody>
                        </table>
                      </div>

                      {/* Nuevos cuadros: Ager, Puer y Vir */}
                      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mt-6">
                        <table className="w-full text-center border-collapse text-sm">
                          <thead>
                            <tr className="bg-blue-100 border-b">
                              <th className="p-2 text-blue-900 font-bold">CASO</th>
                              <th className="p-2 text-blue-900 font-bold" colSpan="2">MASC en -er (ager: pierde 'e')</th>
                              <th className="p-2 text-blue-900 font-bold" colSpan="2">MASC en -er (puer: conserva 'e')</th>
                              <th className="p-2 text-blue-900 font-bold" colSpan="2">MASC en -ir (vir)</th>
                            </tr>
                            <tr className="bg-blue-50/50 border-b text-xs text-blue-800">
                              <th></th><th>Singular</th><th>Plural</th><th>Singular</th><th>Plural</th><th>Singular</th><th>Plural</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Nom</td>
                              <td><LWord r="ager" e="" showDes={showDesinencias}/></td><td><LWord r="agr" e="i" showDes={showDesinencias}/></td>
                              <td><LWord r="puer" e="" showDes={showDesinencias}/></td><td><LWord r="puer" e="i" showDes={showDesinencias}/></td>
                              <td><LWord r="vir" e="" showDes={showDesinencias}/></td><td><LWord r="vir" e="i" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Voc</td>
                              <td><LWord r="ager" e="" showDes={showDesinencias}/></td><td><LWord r="agr" e="i" showDes={showDesinencias}/></td>
                              <td><LWord r="puer" e="" showDes={showDesinencias}/></td><td><LWord r="puer" e="i" showDes={showDesinencias}/></td>
                              <td><LWord r="vir" e="" showDes={showDesinencias}/></td><td><LWord r="vir" e="i" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Acu</td>
                              <td><LWord r="agr" e="um" showDes={showDesinencias}/></td><td><LWord r="agr" e="os" showDes={showDesinencias}/></td>
                              <td><LWord r="puer" e="um" showDes={showDesinencias}/></td><td><LWord r="puer" e="os" showDes={showDesinencias}/></td>
                              <td><LWord r="vir" e="um" showDes={showDesinencias}/></td><td><LWord r="vir" e="os" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Gen</td>
                              <td><LWord r="agr" e="i" showDes={showDesinencias}/></td><td><LWord r="agr" e="orum" showDes={showDesinencias}/></td>
                              <td><LWord r="puer" e="i" showDes={showDesinencias}/></td><td><LWord r="puer" e="orum" showDes={showDesinencias}/></td>
                              <td><LWord r="vir" e="i" showDes={showDesinencias}/></td><td><LWord r="vir" e="orum" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Dat</td>
                              <td><LWord r="agr" e="o" showDes={showDesinencias}/></td><td><LWord r="agr" e="is" showDes={showDesinencias}/></td>
                              <td><LWord r="puer" e="o" showDes={showDesinencias}/></td><td><LWord r="puer" e="is" showDes={showDesinencias}/></td>
                              <td><LWord r="vir" e="o" showDes={showDesinencias}/></td><td><LWord r="vir" e="is" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Abl</td>
                              <td><LWord r="agr" e="o" showDes={showDesinencias}/></td><td><LWord r="agr" e="is" showDes={showDesinencias}/></td>
                              <td><LWord r="puer" e="o" showDes={showDesinencias}/></td><td><LWord r="puer" e="is" showDes={showDesinencias}/></td>
                              <td><LWord r="vir" e="o" showDes={showDesinencias}/></td><td><LWord r="vir" e="is" showDes={showDesinencias}/></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    
                    <div className="rounded-xl overflow-hidden shadow-md border border-slate-200 bg-slate-800 p-1">
                      <div className="aspect-video w-full rounded-lg overflow-hidden">
                        <iframe src="https://www.youtube.com/embed/UY-jDk_19N8" title="2ª Declinación" className="w-full h-full" frameBorder="0" allowFullScreen></iframe>
                      </div>
                    </div>
                  </div>
                </RevealBlock>

                <RevealBlock title="Análisis Profundo: 3ª Declinación">
                  <div className="grid lg:grid-cols-2 gap-6 items-start">
                    <div>
                      <p className="mb-4 text-sm text-slate-700 leading-relaxed">
                        La <strong>tercera declinación</strong> se divide en dos grandes subgrupos que debemos diferenciar, sobre todo por cómo hacen el Genitivo Plural:
                        <br/><br/>
                        1. <strong>Temas en consonante (Imparisílabos):</strong> Muchos tienen distinto número de sílabas en nominativo y genitivo. En <i>miles, militis</i> el genitivo plural es <i>militum</i>.
                        <br/>
                        2. <strong>Temas en -i (Parisílabos):</strong> Muchos son parisílabos, como <i>civis, civis</i>. También hay temas mixtos como <i>urbs, urbis</i>, cuyo genitivo plural es <i>urbium</i>. Comprueba siempre el tema y el modelo. 
                        <br/><br/>
                        *(Ojo con las excepciones cruzadas en los exámenes:
                        <br/>- <strong>Falsos Imparisílabos:</strong> Son imparisílabos pero su raíz acaba en dos consonantes juntas (ej. <LWord r="urb" e="s" showDes={false}/>, <LWord r="urb" e="is" showDes={false}/>). Se declinan como los temas en -i (Gen Plural: <strong>-ium</strong>).
                        <br/>- <strong>Falsos Parisílabos:</strong> Son parisílabos o nombres de parentesco terminados en -ter, pero se declinan como temas en consonante (ej. <LWord r="can" e="is" showDes={false}/>, <LWord r="can" e="is" showDes={false}/>; <LWord r="pat" e="er" showDes={false}/>, <LWord r="pat" e="ris" showDes={false}/>). Toman Genitivo Plural en <strong>-um</strong>).*
                      </p>

                      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 mb-4">
                        <h5 className="font-bold text-emerald-900 text-sm mb-2"><Icon name="fa-solid fa-list" size={14} /> Ejemplos Frecuentes</h5>
                        <ul className="text-sm text-emerald-800 space-y-1 font-serif">
                          <li>• <span className="font-sans font-bold text-xs bg-emerald-200 px-1 rounded">Cons</span> <LWord r="consul" e="" showDes={showDesinencias}/>, <LWord r="consul" e="is" showDes={showDesinencias}/> (m) - cónsul <span className="text-slate-500 font-sans text-xs">(Gen. Pl: consulum)</span></li>
                          <li>• <span className="font-sans font-bold text-xs bg-emerald-200 px-1 rounded">Tema -i</span> <LWord r="civ" e="is" showDes={showDesinencias}/>, <LWord r="civ" e="is" showDes={showDesinencias}/> (m/f) - ciudadano <span className="text-slate-500 font-sans text-xs">(Gen. Pl: civium)</span></li>
                          <li>• <span className="font-sans font-bold text-xs bg-emerald-200 px-1 rounded">Falso Imp.</span> <LWord r="urb" e="s" showDes={showDesinencias}/>, <LWord r="urb" e="is" showDes={showDesinencias}/> (f) - ciudad <span className="text-slate-500 font-sans text-xs">(Gen. Pl: urbium)</span></li>
                          <li>• <span className="font-sans font-bold text-xs bg-emerald-200 px-1 rounded">Falso Par.</span> <LWord r="can" e="is" showDes={showDesinencias}/>, <LWord r="can" e="is" showDes={showDesinencias}/> (m/f) - perro <span className="text-slate-500 font-sans text-xs">(Gen. Pl: canum)</span></li>
                        </ul>
                      </div>

                      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mb-4">
                        <table className="w-full text-center border-collapse text-sm">
                          <thead>
                            <tr className="bg-emerald-100 border-b">
                              <th className="p-2 text-emerald-900 font-bold">CASO</th>
                              <th className="p-2 text-emerald-900 font-bold" colSpan="2">CONSONANTE (consul)</th>
                              <th className="p-2 text-emerald-900 font-bold" colSpan="2">TEMA -I (civis)</th>
                            </tr>
                            <tr className="bg-emerald-50/50 border-b text-xs text-emerald-800">
                              <th></th><th>Singular</th><th>Plural</th><th>Singular</th><th>Plural</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Nom</td><td><LWord r="consul" e="" showDes={showDesinencias}/></td><td><LWord r="consul" e="es" showDes={showDesinencias}/></td><td><LWord r="civ" e="is" showDes={showDesinencias}/></td><td><LWord r="civ" e="es" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Voc</td><td><LWord r="consul" e="" showDes={showDesinencias}/></td><td><LWord r="consul" e="es" showDes={showDesinencias}/></td><td><LWord r="civ" e="is" showDes={showDesinencias}/></td><td><LWord r="civ" e="es" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Acu</td><td><LWord r="consul" e="em" showDes={showDesinencias}/></td><td><LWord r="consul" e="es" showDes={showDesinencias}/></td><td><LWord r="civ" e="em" showDes={showDesinencias}/></td><td><LWord r="civ" e="es" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Gen</td><td><LWord r="consul" e="is" showDes={showDesinencias}/></td><td className="font-bold text-emerald-700"><LWord r="consul" e="um" showDes={showDesinencias}/></td><td><LWord r="civ" e="is" showDes={showDesinencias}/></td><td className="font-bold text-emerald-700"><LWord r="civ" e="ium" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Dat</td><td><LWord r="consul" e="i" showDes={showDesinencias}/></td><td><LWord r="consul" e="ibus" showDes={showDesinencias}/></td><td><LWord r="civ" e="i" showDes={showDesinencias}/></td><td><LWord r="civ" e="ibus" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Abl</td><td><LWord r="consul" e="e" showDes={showDesinencias}/></td><td><LWord r="consul" e="ibus" showDes={showDesinencias}/></td><td><LWord r="civ" e="e" showDes={showDesinencias}/></td><td><LWord r="civ" e="ibus" showDes={showDesinencias}/></td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="rounded-xl overflow-hidden shadow-md border border-slate-200 bg-slate-800 p-1">
                      <div className="aspect-video w-full rounded-lg overflow-hidden">
                        <iframe src="https://www.youtube.com/embed/HjqNk2XTJns" title="3ª Declinación" className="w-full h-full" frameBorder="0" allowFullScreen></iframe>
                      </div>
                    </div>
                  </div>
                </RevealBlock>

                <RevealBlock title="Análisis Profundo: 4ª Declinación">
                  <div className="grid lg:grid-cols-2 gap-6 items-start">
                    <div>
                      <p className="mb-4 text-sm text-slate-700 leading-relaxed">
                        La <strong>cuarta declinación</strong> está compuesta por temas en <strong>-u</strong>. 
                        Abarca palabras <strong>masculinas/femeninas</strong> (terminan en <em>-us</em>) y <strong>neutras</strong> (terminan en <em>-u</em>).
                      </p>

                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
                        <h5 className="font-bold text-amber-900 text-sm mb-2"><Icon name="fa-solid fa-list" size={14} /> Ejemplos Frecuentes</h5>
                        <ul className="text-sm text-amber-800 space-y-1 font-serif">
                          <li>• <LWord r="man" e="us" showDes={showDesinencias}/>, <LWord r="man" e="us" showDes={showDesinencias}/> (f) - mano</li>
                          <li>• <LWord r="exercit" e="us" showDes={showDesinencias}/>, <LWord r="exercit" e="us" showDes={showDesinencias}/> (m) - ejército</li>
                          <li>• <LWord r="corn" e="u" showDes={showDesinencias}/>, <LWord r="corn" e="us" showDes={showDesinencias}/> (n) - cuerno</li>
                        </ul>
                      </div>

                      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mb-4">
                        <table className="w-full text-center border-collapse text-sm">
                          <thead>
                            <tr className="bg-amber-100 border-b">
                              <th className="p-2 text-amber-900 font-bold">CASO</th>
                              <th className="p-2 text-amber-900 font-bold" colSpan="2">FEMENINO (manus)</th>
                              <th className="p-2 text-amber-900 font-bold" colSpan="2">NEUTRO (cornu)</th>
                            </tr>
                            <tr className="bg-amber-50/50 border-b text-xs text-amber-800">
                              <th></th><th>Singular</th><th>Plural</th><th>Singular</th><th>Plural</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Nom</td><td><LWord r="man" e="us" showDes={showDesinencias}/></td><td><LWord r="man" e="us" showDes={showDesinencias}/></td><td><LWord r="corn" e="u" showDes={showDesinencias}/></td><td><LWord r="corn" e="ua" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Voc</td><td><LWord r="man" e="us" showDes={showDesinencias}/></td><td><LWord r="man" e="us" showDes={showDesinencias}/></td><td><LWord r="corn" e="u" showDes={showDesinencias}/></td><td><LWord r="corn" e="ua" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Acu</td><td><LWord r="man" e="um" showDes={showDesinencias}/></td><td><LWord r="man" e="us" showDes={showDesinencias}/></td><td><LWord r="corn" e="u" showDes={showDesinencias}/></td><td><LWord r="corn" e="ua" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Gen</td><td><LWord r="man" e="us" showDes={showDesinencias}/></td><td><LWord r="man" e="uum" showDes={showDesinencias}/></td><td><LWord r="corn" e="us" showDes={showDesinencias}/></td><td><LWord r="corn" e="uum" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Dat</td><td><LWord r="man" e="ui" showDes={showDesinencias}/></td><td><LWord r="man" e="ibus" showDes={showDesinencias}/></td><td><LWord r="corn" e="ui" showDes={showDesinencias}/></td><td><LWord r="corn" e="ibus" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Abl</td><td><LWord r="man" e="u" showDes={showDesinencias}/></td><td><LWord r="man" e="ibus" showDes={showDesinencias}/></td><td><LWord r="corn" e="u" showDes={showDesinencias}/></td><td><LWord r="corn" e="ibus" showDes={showDesinencias}/></td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="rounded-xl overflow-hidden shadow-md border border-slate-200 bg-slate-800 p-1">
                      <div className="aspect-video w-full rounded-lg overflow-hidden">
                        <iframe src="https://www.youtube.com/embed/8w_M4JHkek8" title="4ª Declinación" className="w-full h-full" frameBorder="0" allowFullScreen></iframe>
                      </div>
                    </div>
                  </div>
                </RevealBlock>

                <RevealBlock title="Análisis Profundo: 5ª Declinación">
                  <div className="grid lg:grid-cols-2 gap-6 items-start">
                    <div>
                      <p className="mb-4 text-sm text-slate-700 leading-relaxed">
                        La <strong>quinta declinación</strong> es la que tiene menos palabras y está formada por temas en <strong>-e</strong>. 
                        Casi todas sus palabras son <strong>femeninas</strong>, a excepción de <em>dies</em> (día), que suele usarse en masculino.
                      </p>

                      <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 mb-4">
                        <h5 className="font-bold text-purple-900 text-sm mb-2"><Icon name="fa-solid fa-list" size={14} /> Ejemplos Frecuentes</h5>
                        <ul className="text-sm text-purple-800 space-y-1 font-serif">
                          <li>• <LWord r="di" e="es" showDes={showDesinencias}/>, <LWord r="di" e="ei" showDes={showDesinencias}/> (m/f) - día</li>
                          <li>• <LWord r="r" e="es" showDes={showDesinencias}/>, <LWord r="r" e="ei" showDes={showDesinencias}/> (f) - cosa, asunto</li>
                          <li>• <LWord r="sp" e="es" showDes={showDesinencias}/>, <LWord r="sp" e="ei" showDes={showDesinencias}/> (f) - esperanza</li>
                        </ul>
                      </div>

                      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mb-4">
                        <table className="w-full text-center border-collapse text-sm">
                          <thead>
                            <tr className="bg-purple-100 border-b">
                              <th className="p-2 text-purple-900 font-bold">CASO</th>
                              <th className="p-2 text-purple-900 font-bold">SINGULAR (dies)</th>
                              <th className="p-2 text-purple-900 font-bold">PLURAL (dies)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-2">Nominativo</td><td><LWord r="di" e="es" showDes={showDesinencias}/></td><td><LWord r="di" e="es" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-2">Vocativo</td><td><LWord r="di" e="es" showDes={showDesinencias}/></td><td><LWord r="di" e="es" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-2">Acusativo</td><td><LWord r="di" e="em" showDes={showDesinencias}/></td><td><LWord r="di" e="es" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-2">Genitivo</td><td><LWord r="di" e="ei" showDes={showDesinencias}/></td><td><LWord r="di" e="erum" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-2">Dativo</td><td><LWord r="di" e="ei" showDes={showDesinencias}/></td><td><LWord r="di" e="ebus" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-2">Ablativo</td><td><LWord r="di" e="e" showDes={showDesinencias}/></td><td><LWord r="di" e="ebus" showDes={showDesinencias}/></td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="rounded-xl overflow-hidden shadow-md border border-slate-200 bg-slate-800 p-1">
                      <div className="aspect-video w-full rounded-lg overflow-hidden">
                        <iframe src="https://www.youtube.com/embed/MIBK7fxBZkg" title="5ª Declinación" className="w-full h-full" frameBorder="0" allowFullScreen></iframe>
                      </div>
                    </div>
                  </div>
                </RevealBlock>

                <h3 className="text-2xl font-bold text-indigo-900 border-b-2 border-indigo-100 pb-3 mb-6 mt-10 flex items-center gap-2">
                  <Layers className="text-indigo-500"/> El Adjetivo en Latín
                </h3>

                <RevealBlock title="Análisis Profundo: Adjetivos de la 1ª Clase (2-1-2)">
                  <div className="grid lg:grid-cols-2 gap-6 items-start">
                    <div>
                      <p className="mb-4 text-sm text-slate-700 leading-relaxed">
                        Se denominan <strong>"2-1-2"</strong> porque toman prestadas las terminaciones de la <strong>2ª declinación para el masculino</strong>, la <strong>1ª declinación para el femenino</strong>, y nuevamente la <strong>2ª para el neutro</strong>.
                      </p>

                      <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 mb-4">
                        <h5 className="font-bold text-indigo-900 text-sm mb-2"><Icon name="fa-solid fa-list" size={14} /> Tipos y Ejemplos</h5>
                        <ul className="text-sm text-indigo-800 space-y-1 font-serif">
                          <li>• <span className="font-sans font-bold text-xs bg-indigo-200 px-1 rounded">Regulares</span> <LWord r="bon" e="us" showDes={showDesinencias}/>, <LWord r="bon" e="a" showDes={showDesinencias}/>, <LWord r="bon" e="um" showDes={showDesinencias}/> (bueno)</li>
                          <li>• <span className="font-sans font-bold text-xs bg-indigo-200 px-1 rounded">Acabados en -er</span> <LWord r="pulcher" e="" showDes={showDesinencias}/>, <LWord r="pulchr" e="a" showDes={showDesinencias}/>, <LWord r="pulchr" e="um" showDes={showDesinencias}/> (hermoso)</li>
                        </ul>
                      </div>

                      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mb-4">
                        <table className="w-full text-center border-collapse text-sm">
                          <thead>
                            <tr className="bg-indigo-100 border-b">
                              <th className="p-2 text-indigo-900 font-bold" rowSpan="2">CASO</th>
                              <th className="p-1 text-indigo-900 font-bold border-b border-indigo-200" colSpan="3">SINGULAR (bonus, -a, -um)</th>
                            </tr>
                            <tr className="bg-indigo-50/50 border-b text-xs text-indigo-800">
                              <th className="p-1">Masc (2ª)</th><th className="p-1">Fem (1ª)</th><th className="p-1">Neut (2ª)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Nom</td><td><LWord r="bon" e="us" showDes={showDesinencias}/></td><td><LWord r="bon" e="a" showDes={showDesinencias}/></td><td><LWord r="bon" e="um" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Acus</td><td><LWord r="bon" e="um" showDes={showDesinencias}/></td><td><LWord r="bon" e="am" showDes={showDesinencias}/></td><td><LWord r="bon" e="um" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Gen</td><td><LWord r="bon" e="i" showDes={showDesinencias}/></td><td><LWord r="bon" e="ae" showDes={showDesinencias}/></td><td><LWord r="bon" e="i" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Dat</td><td><LWord r="bon" e="o" showDes={showDesinencias}/></td><td><LWord r="bon" e="ae" showDes={showDesinencias}/></td><td><LWord r="bon" e="o" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Abl</td><td><LWord r="bon" e="o" showDes={showDesinencias}/></td><td><LWord r="bon" e="a" showDes={showDesinencias}/></td><td><LWord r="bon" e="o" showDes={showDesinencias}/></td></tr>
                          </tbody>
                        </table>
                      </div>

                      {/* Cuadro para adjetivos en -er (pulcher) */}
                      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mb-4">
                        <table className="w-full text-center border-collapse text-sm">
                          <thead>
                            <tr className="bg-indigo-100 border-b">
                              <th className="p-2 text-indigo-900 font-bold" rowSpan="2">CASO</th>
                              <th className="p-1 text-indigo-900 font-bold border-b border-indigo-200" colSpan="3">SINGULAR (-er: pulcher, pulchra...)</th>
                            </tr>
                            <tr className="bg-indigo-50/50 border-b text-xs text-indigo-800">
                              <th className="p-1">Masc (2ª)</th><th className="p-1">Fem (1ª)</th><th className="p-1">Neut (2ª)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Nom</td><td><LWord r="pulcher" e="" showDes={showDesinencias}/></td><td><LWord r="pulchr" e="a" showDes={showDesinencias}/></td><td><LWord r="pulchr" e="um" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Acus</td><td><LWord r="pulchr" e="um" showDes={showDesinencias}/></td><td><LWord r="pulchr" e="am" showDes={showDesinencias}/></td><td><LWord r="pulchr" e="um" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Gen</td><td><LWord r="pulchr" e="i" showDes={showDesinencias}/></td><td><LWord r="pulchr" e="ae" showDes={showDesinencias}/></td><td><LWord r="pulchr" e="i" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Dat</td><td><LWord r="pulchr" e="o" showDes={showDesinencias}/></td><td><LWord r="pulchr" e="ae" showDes={showDesinencias}/></td><td><LWord r="pulchr" e="o" showDes={showDesinencias}/></td></tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Abl</td><td><LWord r="pulchr" e="o" showDes={showDesinencias}/></td><td><LWord r="pulchr" e="a" showDes={showDesinencias}/></td><td><LWord r="pulchr" e="o" showDes={showDesinencias}/></td></tr>
                          </tbody>
                        </table>
                      </div>

                    </div>
                    <div className="rounded-xl overflow-hidden shadow-md border border-slate-200 bg-slate-800 p-1">
                      <div className="aspect-video w-full rounded-lg overflow-hidden">
                        <iframe src="https://www.youtube.com/embed/7PjcOe3DRaY" title="Adjetivos 1ª Clase" className="w-full h-full" frameBorder="0" allowFullScreen></iframe>
                      </div>
                    </div>
                  </div>
                </RevealBlock>

                <RevealBlock title="Análisis Profundo: Adjetivos de la 2ª Clase (3ª Decl.)">
                  <div className="grid lg:grid-cols-2 gap-6 items-start">
                    <div>
                      <p className="mb-4 text-sm text-slate-700 leading-relaxed">
                        Se declinan exclusivamente por la <strong>tercera declinación</strong> y en su mayoría siguen los temas en -i, con ablativo singular en <em>-i</em> y genitivo plural en <em>-ium</em>. Hay excepciones, como <em>vetus, veteris</em>, que hace <em>vetere</em> y <em>veterum</em>. Según sus terminaciones en el Nominativo Singular, se dividen en tres grupos. A continuación se muestran completos en Singular y Plural.
                      </p>

                      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 mb-4">
                        <h5 className="font-bold text-emerald-900 text-sm mb-2"><Icon name="fa-solid fa-list" size={14} /> Tipos y Ejemplos</h5>
                        <ul className="text-sm text-emerald-800 space-y-1 font-serif">
                          <li>• <span className="font-sans font-bold text-xs bg-emerald-200 px-1 rounded">3 Term</span> <LWord r="acer" e="" showDes={showDesinencias}/>, <LWord r="acr" e="is" showDes={showDesinencias}/>, <LWord r="acr" e="e" showDes={showDesinencias}/> (agudo/fuerte)</li>
                          <li>• <span className="font-sans font-bold text-xs bg-emerald-200 px-1 rounded">2 Term</span> <LWord r="omn" e="is" showDes={showDesinencias}/>, <LWord r="omn" e="e" showDes={showDesinencias}/> (todo)</li>
                          <li>• <span className="font-sans font-bold text-xs bg-emerald-200 px-1 rounded">1 Term</span> <LWord r="felix" e="" showDes={showDesinencias}/>, <LWord r="felic" e="is" showDes={showDesinencias}/> (feliz)</li>
                        </ul>
                      </div>

                      {/* Cuadro de 3 Terminaciones (acer) COMPLETO */}
                      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mb-4">
                        <table className="w-full text-center border-collapse text-sm">
                          <thead>
                            <tr className="bg-emerald-100 border-b">
                              <th className="p-2 text-emerald-900 font-bold" rowSpan="2">CASO</th>
                              <th className="p-1 text-emerald-900 font-bold border-b border-emerald-200" colSpan="3">SINGULAR</th>
                              <th className="p-1 text-emerald-900 font-bold border-b border-emerald-200" colSpan="3">PLURAL</th>
                            </tr>
                            <tr className="bg-emerald-50/50 border-b text-xs text-emerald-800">
                              <th className="p-1">Masc</th><th className="p-1">Fem</th><th className="p-1">Neutro</th>
                              <th className="p-1">Masc</th><th className="p-1">Fem</th><th className="p-1">Neutro</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Nom/Voc</td>
                              <td><LWord r="acer" e="" showDes={showDesinencias}/></td><td><LWord r="acr" e="is" showDes={showDesinencias}/></td><td><LWord r="acr" e="e" showDes={showDesinencias}/></td>
                              <td><LWord r="acr" e="es" showDes={showDesinencias}/></td><td><LWord r="acr" e="es" showDes={showDesinencias}/></td><td className="text-emerald-700 font-bold"><LWord r="acr" e="ia" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Acus</td>
                              <td><LWord r="acr" e="em" showDes={showDesinencias}/></td><td><LWord r="acr" e="em" showDes={showDesinencias}/></td><td><LWord r="acr" e="e" showDes={showDesinencias}/></td>
                              <td><LWord r="acr" e="es" showDes={showDesinencias}/></td><td><LWord r="acr" e="es" showDes={showDesinencias}/></td><td className="text-emerald-700 font-bold"><LWord r="acr" e="ia" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Gen</td>
                              <td><LWord r="acr" e="is" showDes={showDesinencias}/></td><td><LWord r="acr" e="is" showDes={showDesinencias}/></td><td><LWord r="acr" e="is" showDes={showDesinencias}/></td>
                              <td colSpan="3" className="font-bold text-emerald-700"><LWord r="acr" e="ium" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Dat</td>
                              <td><LWord r="acr" e="i" showDes={showDesinencias}/></td><td><LWord r="acr" e="i" showDes={showDesinencias}/></td><td><LWord r="acr" e="i" showDes={showDesinencias}/></td>
                              <td colSpan="3"><LWord r="acr" e="ibus" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Abl</td>
                              <td colSpan="3"><LWord r="acr" e="i" showDes={showDesinencias}/></td>
                              <td colSpan="3"><LWord r="acr" e="ibus" showDes={showDesinencias}/></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      {/* Cuadro de 2 Terminaciones (omnis) COMPLETO */}
                      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mb-4">
                        <table className="w-full text-center border-collapse text-sm">
                          <thead>
                            <tr className="bg-emerald-100 border-b">
                              <th className="p-2 text-emerald-900 font-bold" rowSpan="2">CASO</th>
                              <th className="p-1 text-emerald-900 font-bold border-b border-emerald-200" colSpan="2">SINGULAR</th>
                              <th className="p-1 text-emerald-900 font-bold border-b border-emerald-200" colSpan="2">PLURAL</th>
                            </tr>
                            <tr className="bg-emerald-50/50 border-b text-xs text-emerald-800">
                              <th className="p-1">Masc/Fem</th><th className="p-1">Neutro</th>
                              <th className="p-1">Masc/Fem</th><th className="p-1">Neutro</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Nom/Voc</td>
                              <td><LWord r="omn" e="is" showDes={showDesinencias}/></td><td><LWord r="omn" e="e" showDes={showDesinencias}/></td>
                              <td><LWord r="omn" e="es" showDes={showDesinencias}/></td><td className="text-emerald-700 font-bold"><LWord r="omn" e="ia" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Acus</td>
                              <td><LWord r="omn" e="em" showDes={showDesinencias}/></td><td><LWord r="omn" e="e" showDes={showDesinencias}/></td>
                              <td><LWord r="omn" e="es" showDes={showDesinencias}/></td><td className="text-emerald-700 font-bold"><LWord r="omn" e="ia" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Gen</td>
                              <td colSpan="2"><LWord r="omn" e="is" showDes={showDesinencias}/></td>
                              <td colSpan="2" className="text-emerald-700 font-bold"><LWord r="omn" e="ium" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Dat</td>
                              <td colSpan="2"><LWord r="omn" e="i" showDes={showDesinencias}/></td>
                              <td colSpan="2"><LWord r="omn" e="ibus" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Abl</td>
                              <td colSpan="2"><LWord r="omn" e="i" showDes={showDesinencias}/></td>
                              <td colSpan="2"><LWord r="omn" e="ibus" showDes={showDesinencias}/></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      {/* Cuadro de 1 Terminación (felix) COMPLETO */}
                      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mb-4">
                        <table className="w-full text-center border-collapse text-sm">
                          <thead>
                            <tr className="bg-emerald-100 border-b">
                              <th className="p-2 text-emerald-900 font-bold" rowSpan="2">CASO</th>
                              <th className="p-1 text-emerald-900 font-bold border-b border-emerald-200" colSpan="2">SINGULAR</th>
                              <th className="p-1 text-emerald-900 font-bold border-b border-emerald-200" colSpan="2">PLURAL</th>
                            </tr>
                            <tr className="bg-emerald-50/50 border-b text-xs text-emerald-800">
                              <th className="p-1">Masc/Fem</th><th className="p-1">Neutro</th>
                              <th className="p-1">Masc/Fem</th><th className="p-1">Neutro</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Nom/Voc</td>
                              <td colSpan="2"><LWord r="felix" e="" showDes={showDesinencias}/></td>
                              <td><LWord r="felic" e="es" showDes={showDesinencias}/></td><td className="text-emerald-700 font-bold"><LWord r="felic" e="ia" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Acus</td>
                              <td><LWord r="felic" e="em" showDes={showDesinencias}/></td><td><LWord r="felix" e="" showDes={showDesinencias}/></td>
                              <td><LWord r="felic" e="es" showDes={showDesinencias}/></td><td className="text-emerald-700 font-bold"><LWord r="felic" e="ia" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Gen</td>
                              <td colSpan="2"><LWord r="felic" e="is" showDes={showDesinencias}/></td>
                              <td colSpan="2" className="text-emerald-700 font-bold"><LWord r="felic" e="ium" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Dat</td>
                              <td colSpan="2"><LWord r="felic" e="i" showDes={showDesinencias}/></td>
                              <td colSpan="2"><LWord r="felic" e="ibus" showDes={showDesinencias}/></td>
                            </tr>
                            <tr className="hover:bg-slate-50"><td className="font-semibold text-slate-600 bg-slate-50/50 p-1">Abl</td>
                              <td colSpan="2"><LWord r="felic" e="i" showDes={showDesinencias}/></td>
                              <td colSpan="2"><LWord r="felic" e="ibus" showDes={showDesinencias}/></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                    </div>
                    <div className="rounded-xl overflow-hidden shadow-md border border-slate-200 bg-slate-800 p-1">
                      <div className="aspect-video w-full rounded-lg overflow-hidden">
                        <iframe src="https://www.youtube.com/embed/2LvCwmrhNEQ" title="Adjetivos 2ª Clase" className="w-full h-full" frameBorder="0" allowFullScreen></iframe>
                      </div>
                    </div>
                  </div>
                </RevealBlock>
              </section>
            )}

            {/* TAB CONTENT: PRÁCTICA DE DECLINACIONES */}
            {activeTab === 'practica' && (
              <section className="bg-white rounded-3xl shadow-lg p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-2xl font-bold text-indigo-900 border-b-2 border-indigo-100 pb-3 mb-6 flex items-center gap-2">
                  <ListChecks className="text-indigo-500"/> Práctica de Declinaciones
                </h3>
                
                {/* EXERCISE 1 */}
                <div className="mb-10">
                  <div className="bg-slate-800 text-white p-4 rounded-t-xl font-bold font-serif text-lg flex justify-between items-center">
                    <span>1. agricola, -ae (m) + miser, misera, miserum</span>
                    <span className="text-xs bg-slate-700 px-3 py-1 rounded-full font-sans font-normal tracking-wide">1ª Decl. + Adj 2-1-2</span>
                  </div>
                  
                  <TeacherNote title="¡Cuidado con la Trampa del Género!">
                    Aunque <em>agricola</em> se declina por la 1ª declinación (típicamente femenina), su género es <strong>MASCULINO</strong> (campesino). 
                    Por tanto, el adjetivo debe concordar en <strong>masculino</strong>, declinándose por la 2ª declinación. Observa cómo al activar el botón de "Rayos X" arriba, verás las desinencias de la 1ª y 2ª declinación conviviendo juntas.
                  </TeacherNote>

                  <div className="overflow-x-auto rounded-b-xl border-x border-b border-slate-200 shadow-sm">
                    <table className="w-full text-center border-collapse">
                      <thead><tr className="bg-slate-50 border-b"><th className="p-3 text-slate-500">CASO</th><th className="p-3 text-slate-500">SINGULAR</th><th className="p-3 text-slate-500">PLURAL</th></tr></thead>
                      <tbody className="divide-y divide-slate-100">
                        <tr className="hover:bg-slate-50/50"><td className="p-3 font-bold text-slate-600 bg-slate-50/30">NOM</td><td><LWord r="agricol" e="a" showDes={showDesinencias}/> <LWord r="miser" e="" showDes={showDesinencias}/></td><td><LWord r="agricol" e="ae" showDes={showDesinencias}/> <LWord r="miser" e="i" showDes={showDesinencias}/></td></tr>
                        <tr className="hover:bg-slate-50/50"><td className="p-3 font-bold text-slate-600 bg-slate-50/30">VOC</td><td><LWord r="agricol" e="a" showDes={showDesinencias}/> <LWord r="miser" e="" showDes={showDesinencias}/></td><td><LWord r="agricol" e="ae" showDes={showDesinencias}/> <LWord r="miser" e="i" showDes={showDesinencias}/></td></tr>
                        <tr className="hover:bg-slate-50/50"><td className="p-3 font-bold text-slate-600 bg-slate-50/30">ACU</td><td><LWord r="agricol" e="am" showDes={showDesinencias}/> <LWord r="miser" e="um" showDes={showDesinencias}/></td><td><LWord r="agricol" e="as" showDes={showDesinencias}/> <LWord r="miser" e="os" showDes={showDesinencias}/></td></tr>
                        <tr className="hover:bg-slate-50/50"><td className="p-3 font-bold text-slate-600 bg-slate-50/30">GEN</td><td><LWord r="agricol" e="ae" showDes={showDesinencias}/> <LWord r="miser" e="i" showDes={showDesinencias}/></td><td><LWord r="agricol" e="arum" showDes={showDesinencias}/> <LWord r="miser" e="orum" showDes={showDesinencias}/></td></tr>
                        <tr className="hover:bg-slate-50/50"><td className="p-3 font-bold text-slate-600 bg-slate-50/30">DAT</td><td><LWord r="agricol" e="ae" showDes={showDesinencias}/> <LWord r="miser" e="o" showDes={showDesinencias}/></td><td><LWord r="agricol" e="is" showDes={showDesinencias}/> <LWord r="miser" e="is" showDes={showDesinencias}/></td></tr>
                        <tr className="hover:bg-slate-50/50"><td className="p-3 font-bold text-slate-600 bg-slate-50/30">ABL</td><td><LWord r="agricol" e="a" showDes={showDesinencias}/> <LWord r="miser" e="o" showDes={showDesinencias}/></td><td><LWord r="agricol" e="is" showDes={showDesinencias}/> <LWord r="miser" e="is" showDes={showDesinencias}/></td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* EXERCISE 2 */}
                <div className="mb-10">
                  <div className="bg-slate-800 text-white p-4 rounded-t-xl font-bold font-serif text-lg flex justify-between items-center">
                    <span>2. miles, milit-is (m) + acer, acr-is, acr-e</span>
                    <span className="text-xs bg-slate-700 px-3 py-1 rounded-full font-sans font-normal tracking-wide">3ª Decl. Cons + Adj 3ª (i)</span>
                  </div>
                  
                  <PremiumTip 
                    title="Sustantivo en Consonante vs Adjetivo en -i"
                    text="Presta atención al Genitivo Plural: El sustantivo 'miles' es imparisílabo (tema consonante), por lo que hace el Genitivo Plural en '-um'. Sin embargo, muchos adjetivos de la 3ª declinación siguen el modelo de los temas en -i, por lo que su Genitivo Plural es '-ium' (milit-um acr-ium)."
                  />

                  <div className="overflow-x-auto rounded-b-xl border-x border-b border-slate-200 shadow-sm">
                    <table className="w-full text-center border-collapse">
                      <thead><tr className="bg-slate-50 border-b"><th className="p-3 text-slate-500">CASO</th><th className="p-3 text-slate-500">SINGULAR</th><th className="p-3 text-slate-500">PLURAL</th></tr></thead>
                      <tbody className="divide-y divide-slate-100">
                        <tr className="hover:bg-slate-50/50"><td className="p-3 font-bold text-slate-600 bg-slate-50/30">NOM</td><td><LWord r="miles" e="" showDes={showDesinencias}/> <LWord r="acer" e="" showDes={showDesinencias}/></td><td><LWord r="milit" e="es" showDes={showDesinencias}/> <LWord r="acr" e="es" showDes={showDesinencias}/></td></tr>
                        <tr className="hover:bg-slate-50/50"><td className="p-3 font-bold text-slate-600 bg-slate-50/30">VOC</td><td><LWord r="miles" e="" showDes={showDesinencias}/> <LWord r="acer" e="" showDes={showDesinencias}/></td><td><LWord r="milit" e="es" showDes={showDesinencias}/> <LWord r="acr" e="es" showDes={showDesinencias}/></td></tr>
                        <tr className="hover:bg-slate-50/50"><td className="p-3 font-bold text-slate-600 bg-slate-50/30">ACU</td><td><LWord r="milit" e="em" showDes={showDesinencias}/> <LWord r="acr" e="em" showDes={showDesinencias}/></td><td><LWord r="milit" e="es" showDes={showDesinencias}/> <LWord r="acr" e="es" showDes={showDesinencias}/></td></tr>
                        <tr className="hover:bg-slate-50/50"><td className="p-3 font-bold text-slate-600 bg-slate-50/30">GEN</td><td><LWord r="milit" e="is" showDes={showDesinencias}/> <LWord r="acr" e="is" showDes={showDesinencias}/></td><td><LWord r="milit" e="um" showDes={showDesinencias}/> <LWord r="acr" e="ium" showDes={showDesinencias}/></td></tr>
                        <tr className="hover:bg-slate-50/50"><td className="p-3 font-bold text-slate-600 bg-slate-50/30">DAT</td><td><LWord r="milit" e="i" showDes={showDesinencias}/> <LWord r="acr" e="i" showDes={showDesinencias}/></td><td><LWord r="milit" e="ibus" showDes={showDesinencias}/> <LWord r="acr" e="ibus" showDes={showDesinencias}/></td></tr>
                        <tr className="hover:bg-slate-50/50"><td className="p-3 font-bold text-slate-600 bg-slate-50/30">ABL</td><td><LWord r="milit" e="e" showDes={showDesinencias}/> <LWord r="acr" e="i" showDes={showDesinencias}/></td><td><LWord r="milit" e="ibus" showDes={showDesinencias}/> <LWord r="acr" e="ibus" showDes={showDesinencias}/></td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* EXERCISE 3 */}
                <div>
                  <div className="bg-slate-800 text-white p-4 rounded-t-xl font-bold font-serif text-lg flex justify-between items-center">
                    <span>3. on-us, oner-is (n) + grav-is, -e</span>
                    <span className="text-xs bg-slate-700 px-3 py-1 rounded-full font-sans font-normal tracking-wide">3ª Decl. Neutro + Adj 3ª Neutro</span>
                  </div>
                  
                  <TeacherNote title="Regla de Oro de los Neutros">
                    Recuerda que TODAS las palabras neutras en latín cumplen estrictamente esta regla: el Nominativo, Vocativo y Acusativo son <strong>idénticos</strong> (onus grave). Y en plural, esos mismos tres casos siempre terminan en <strong>-a</strong> o <strong>-ia</strong> (onera gravia).
                  </TeacherNote>

                  <div className="overflow-x-auto rounded-b-xl border-x border-b border-slate-200 shadow-sm">
                    <table className="w-full text-center border-collapse">
                      <thead><tr className="bg-slate-50 border-b"><th className="p-3 text-slate-500">CASO</th><th className="p-3 text-slate-500">SINGULAR</th><th className="p-3 text-slate-500">PLURAL</th></tr></thead>
                      <tbody className="divide-y divide-slate-100">
                        <tr className="hover:bg-slate-50/50 bg-indigo-50/20"><td className="p-3 font-bold text-indigo-700 bg-slate-50/30">NOM</td><td><LWord r="onus" e="" showDes={showDesinencias}/> <LWord r="grav" e="e" showDes={showDesinencias}/></td><td><LWord r="oner" e="a" showDes={showDesinencias}/> <LWord r="grav" e="ia" showDes={showDesinencias}/></td></tr>
                        <tr className="hover:bg-slate-50/50 bg-indigo-50/20"><td className="p-3 font-bold text-indigo-700 bg-slate-50/30">VOC</td><td><LWord r="onus" e="" showDes={showDesinencias}/> <LWord r="grav" e="e" showDes={showDesinencias}/></td><td><LWord r="oner" e="a" showDes={showDesinencias}/> <LWord r="grav" e="ia" showDes={showDesinencias}/></td></tr>
                        <tr className="hover:bg-slate-50/50 bg-indigo-50/20"><td className="p-3 font-bold text-indigo-700 bg-slate-50/30">ACU</td><td><LWord r="onus" e="" showDes={showDesinencias}/> <LWord r="grav" e="e" showDes={showDesinencias}/></td><td><LWord r="oner" e="a" showDes={showDesinencias}/> <LWord r="grav" e="ia" showDes={showDesinencias}/></td></tr>
                        <tr className="hover:bg-slate-50/50"><td className="p-3 font-bold text-slate-600 bg-slate-50/30">GEN</td><td><LWord r="oner" e="is" showDes={showDesinencias}/> <LWord r="grav" e="is" showDes={showDesinencias}/></td><td><LWord r="oner" e="um" showDes={showDesinencias}/> <LWord r="grav" e="ium" showDes={showDesinencias}/></td></tr>
                        <tr className="hover:bg-slate-50/50"><td className="p-3 font-bold text-slate-600 bg-slate-50/30">DAT</td><td><LWord r="oner" e="i" showDes={showDesinencias}/> <LWord r="grav" e="i" showDes={showDesinencias}/></td><td><LWord r="oner" e="ibus" showDes={showDesinencias}/> <LWord r="grav" e="ibus" showDes={showDesinencias}/></td></tr>
                        <tr className="hover:bg-slate-50/50"><td className="p-3 font-bold text-slate-600 bg-slate-50/30">ABL</td><td><LWord r="oner" e="e" showDes={showDesinencias}/> <LWord r="grav" e="i" showDes={showDesinencias}/></td><td><LWord r="oner" e="ibus" showDes={showDesinencias}/> <LWord r="grav" e="ibus" showDes={showDesinencias}/></td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

              </section>
            )}

            {/* TAB CONTENT: VERBOS */}
            {activeTab === 'verbos' && (
              <section className="bg-white rounded-3xl shadow-lg p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-2xl font-bold text-indigo-900 border-b-2 border-indigo-100 pb-3 mb-6 flex items-center gap-2">
                  <History className="text-indigo-500"/> El Verbo Latino
                </h3>
                
                <PremiumTip 
                  title="Vocal de Unión (3ª Conjugación)"
                  text="Nota en el verbo 'Rego' que, al ser de la 3ª conjugación (tema en consonante reg-), necesita una vocal de unión o 'temática' para unir la raíz a las desinencias (reg-i-s, reg-i-t). En la 1ª conjugación (am-a-s) la vocal del tema '-a-' ya cumple esa función."
                />

                <div className="bg-white border-2 border-slate-100 rounded-2xl overflow-hidden shadow-sm mt-6">
                  <div className="bg-gradient-to-r from-slate-100 to-slate-50 p-4 border-b border-slate-200">
                    <h4 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                      <CheckCircle size={20} className="text-emerald-500"/> Presente de Indicativo
                    </h4>
                  </div>
                  <div className="overflow-x-auto p-4">
                    <table className="w-full text-center border-collapse">
                      <thead>
                        <tr>
                          <th className="p-2 border-b-2"></th>
                          <th className="p-2 border-b-2 font-bold text-indigo-800 bg-indigo-50/50 rounded-t-lg" colSpan="2">VOZ ACTIVA</th>
                          <th className="p-2 border-b-2 font-bold text-emerald-800 bg-emerald-50/50 rounded-t-lg" colSpan="2">VOZ PASIVA</th>
                        </tr>
                        <tr className="text-sm text-slate-500">
                          <th className="p-3 border-b border-r text-left bg-slate-50">Persona</th>
                          <th className="p-3 border-b bg-indigo-50/30">Rego (3ª)</th>
                          <th className="p-3 border-b border-r bg-indigo-50/30">Amo (1ª)</th>
                          <th className="p-3 border-b bg-emerald-50/30">Regor (3ª)</th>
                          <th className="p-3 border-b bg-emerald-50/30">Amor (1ª)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        <tr className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-3 border-r bg-slate-50/30 font-semibold text-left">1ª Sing.</td>
                          <td><LWord r="reg" e="o" showDes={showDesinencias}/></td>
                          <td className="border-r"><LWord r="am" e="o" showDes={showDesinencias}/></td>
                          <td><LWord r="reg" e="or" showDes={showDesinencias}/></td>
                          <td><LWord r="am" e="or" showDes={showDesinencias}/></td>
                        </tr>
                        <tr className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-3 border-r bg-slate-50/30 font-semibold text-left">2ª Sing.</td>
                          <td><LWord r="reg" e="is" showDes={showDesinencias}/></td>
                          <td className="border-r"><LWord r="am" e="as" showDes={showDesinencias}/></td>
                          <td><LWord r="reg" e="eris" showDes={showDesinencias}/></td>
                          <td><LWord r="am" e="aris" showDes={showDesinencias}/></td>
                        </tr>
                        <tr className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-3 border-r bg-slate-50/30 font-semibold text-left">3ª Sing.</td>
                          <td><LWord r="reg" e="it" showDes={showDesinencias}/></td>
                          <td className="border-r"><LWord r="am" e="at" showDes={showDesinencias}/></td>
                          <td><LWord r="reg" e="itur" showDes={showDesinencias}/></td>
                          <td><LWord r="am" e="atur" showDes={showDesinencias}/></td>
                        </tr>
                        <tr className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-3 border-r bg-slate-50/30 font-semibold text-left">1ª Plur.</td>
                          <td><LWord r="reg" e="imus" showDes={showDesinencias}/></td>
                          <td className="border-r"><LWord r="am" e="amus" showDes={showDesinencias}/></td>
                          <td><LWord r="reg" e="imur" showDes={showDesinencias}/></td>
                          <td><LWord r="am" e="amur" showDes={showDesinencias}/></td>
                        </tr>
                        <tr className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-3 border-r bg-slate-50/30 font-semibold text-left">2ª Plur.</td>
                          <td><LWord r="reg" e="itis" showDes={showDesinencias}/></td>
                          <td className="border-r"><LWord r="am" e="atis" showDes={showDesinencias}/></td>
                          <td><LWord r="reg" e="imini" showDes={showDesinencias}/></td>
                          <td><LWord r="am" e="amini" showDes={showDesinencias}/></td>
                        </tr>
                        <tr className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-3 border-r bg-slate-50/30 font-semibold text-left">3ª Plur.</td>
                          <td><LWord r="reg" e="unt" showDes={showDesinencias}/></td>
                          <td className="border-r"><LWord r="am" e="ant" showDes={showDesinencias}/></td>
                          <td><LWord r="reg" e="untur" showDes={showDesinencias}/></td>
                          <td><LWord r="am" e="antur" showDes={showDesinencias}/></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <RevealBlock title="Mostrar Formas No Personales e Imperativo">
                   <div className="overflow-x-auto mt-2">
                      <table className="w-full text-center border-collapse">
                        <thead>
                          <tr className="bg-slate-100 text-slate-700">
                            <th className="p-3 border">MODO / FORMA</th>
                            <th className="p-3 border">Rego (3ª)</th>
                            <th className="p-3 border">Amo (1ª)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          <tr><td className="p-3 border text-left font-bold bg-slate-50" colSpan="3">INFINITIVO</td></tr>
                          <tr><td className="p-3 border text-left">Presente Activo</td><td className="p-3 border"><LWord r="reg" e="ere" showDes={showDesinencias}/></td><td className="p-3 border"><LWord r="am" e="are" showDes={showDesinencias}/></td></tr>
                          <tr><td className="p-3 border text-left">Perfecto Activo</td><td className="p-3 border"><LWord r="rex" e="isse" showDes={showDesinencias}/></td><td className="p-3 border"><LWord r="amav" e="isse" showDes={showDesinencias}/></td></tr>
                          
                          <tr><td className="p-3 border text-left font-bold bg-slate-50" colSpan="3">IMPERATIVO PRESENTE</td></tr>
                          <tr><td className="p-3 border text-left">2ª Persona Singular</td><td className="p-3 border"><LWord r="reg" e="e" showDes={showDesinencias}/></td><td className="p-3 border"><LWord r="am" e="a" showDes={showDesinencias}/></td></tr>
                          <tr><td className="p-3 border text-left">2ª Persona Plural</td><td className="p-3 border"><LWord r="reg" e="ite" showDes={showDesinencias}/></td><td className="p-3 border"><LWord r="am" e="ate" showDes={showDesinencias}/></td></tr>

                          <tr><td className="p-3 border text-left font-bold bg-slate-50" colSpan="3">PARTICIPIO</td></tr>
                          <tr><td className="p-3 border text-left">Presente (Activo)</td><td className="p-3 border"><LWord r="reg" e="ens, -entis" showDes={showDesinencias}/></td><td className="p-3 border"><LWord r="am" e="ans, -antis" showDes={showDesinencias}/></td></tr>
                          <tr><td className="p-3 border text-left">Perfecto (Pasivo)</td><td className="p-3 border"><LWord r="rect" e="us, a, um" showDes={showDesinencias}/></td><td className="p-3 border"><LWord r="amat" e="us, a, um" showDes={showDesinencias}/></td></tr>
                        </tbody>
                      </table>
                   </div>
                </RevealBlock>

              </section>
            )}

            {/* TAB CONTENT: CULTURA */}
            {activeTab === 'cultura' && (
              <section className="bg-white rounded-3xl shadow-lg p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b-2 border-indigo-100 pb-4 mb-6">
                  <h3 className="text-2xl font-bold text-indigo-900 flex items-center gap-2">
                    <Award className="text-indigo-500"/> Test de Cultura e Historia
                  </h3>
                  
                  {/* Progress Tracker */}
                  <div className="mt-4 md:mt-0 flex flex-col items-end">
                    <div role="status" className="flex items-center gap-2 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 px-4 py-2 rounded-full font-bold text-indigo-800 shadow-sm">
                      <Award size={20} className="text-purple-500"/>
                      Puntuación: {quizScore} / {quizQuestions.length}
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full mt-2 overflow-hidden">
                      <div 
                        className="bg-indigo-500 h-full transition-all duration-500 ease-out"
                        style={{ width: `${(quizState.filter(s => s !== null).length / quizQuestions.length) * 100}%` }}
                      />
                    </div>
                  {quizState.every(Boolean) && (
                                    <button type="button" className="mt-3 rounded-lg bg-indigo-700 text-white px-4 py-2"
                                        onClick={() => setQuizState(quizQuestions.map(() => null))}>Repetir el test</button>
                                )}
                  </div>
                </div>
                
                <p className="text-slate-600 mb-8 text-lg">Haz clic en la respuesta correcta. Al contestar, recibirás una explicación histórica detallada elaborada por el departamento.</p>

                <div className="space-y-8">
                  {quizQuestions.map((q, qIndex) => {
                    const status = quizState[qIndex];
                    const isAnswered = status !== null;

                    return (
                      <div key={q.id} className={`p-6 rounded-2xl border-2 transition-all duration-300 shadow-sm ${isAnswered ? (status.isCorrect ? 'border-emerald-300 bg-emerald-50/40' : 'border-rose-300 bg-rose-50/40') : 'border-slate-200 bg-white hover:border-indigo-300 hover:shadow-md'}`}>
                        <h4 className="font-semibold text-lg text-slate-800 mb-5 flex items-start gap-3">
                          <span className="bg-slate-800 text-white w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm shadow-sm">{qIndex + 1}</span> 
                          <span className="mt-1">{q.q}</span>
                        </h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {q.options.map((opt, oIndex) => {
                            let btnClass = "text-left p-4 rounded-xl border-2 transition-all text-[0.95rem] font-medium ";
                            let Icon = null;
                            
                            if (!isAnswered) {
                              btnClass += "border-slate-100 bg-slate-50 hover:border-indigo-400 hover:bg-indigo-50 hover:shadow-sm text-slate-700 active:scale-[0.98]";
                            } else {
                              if (q.correct === oIndex) {
                                btnClass += "border-emerald-500 bg-emerald-100 text-emerald-900 shadow-sm";
                                Icon = <Check size={20} className="text-emerald-600" />;
                              } else if (status.selected === oIndex) {
                                btnClass += "border-rose-500 bg-rose-100 text-rose-900 shadow-sm";
                                Icon = <X size={20} className="text-rose-600" />;
                              } else {
                                btnClass += "border-slate-100 bg-white text-slate-400 opacity-60";
                              }
                            }

                            return (
                              <button
                                key={oIndex}
                                onClick={() => handleQuizAnswer(qIndex, oIndex)}
                                disabled={isAnswered}
                                className={`${btnClass} flex items-center justify-between`}
                              >
                                <span>{opt}</span>
                                {Icon}
                              </button>
                            );
                          })}
                        </div>
                        
                        {isAnswered && (
                          <div className={`mt-5 p-5 rounded-xl text-sm flex gap-3 items-start animate-in fade-in slide-in-from-top-4 ${status.isCorrect ? 'bg-emerald-100/80 text-emerald-900 border border-emerald-200' : 'bg-rose-100/80 text-rose-900 border border-rose-200'}`}>
                            <Info size={22} className="shrink-0 mt-0.5" />
                            <div className="leading-relaxed">
                              <strong className="block mb-1 text-[1rem]">{status.isCorrect ? '¡Excelente!' : 'Respuesta incorrecta.'}</strong> {q.exp}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {quizScore === quizQuestions.length && quizQuestions.length > 0 && (
                  <div className="mt-10 p-8 bg-gradient-to-br from-yellow-100 via-amber-100 to-yellow-200 rounded-2xl border-2 border-yellow-300 text-center animate-in zoom-in duration-500 shadow-xl">
                    <h3 className="text-3xl font-black text-amber-800 flex justify-center items-center gap-3">
                      <Award size={36} className="text-amber-600" /> ¡Summa Cum Laude!
                    </h3>
                    <p className="text-amber-900 mt-3 text-lg font-medium">Has conseguido un {quizScore}/{quizQuestions.length} perfecto en el test histórico.</p>
                  </div>
                )}
              </section>
            )}

          </div>
        </div>
      );
    }

    // --- RENDERIZADO INICIAL ---
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<App />);
