import React, { useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { 
  collection, 
  getDocs, 
  query, 
  where, 
  addDoc,
  serverTimestamp,
  doc,
  getDoc,
  onSnapshot
} from 'firebase/firestore';
import { auth, db } from '../firebase';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';

// ─── Manual de Usuario HTML/Markdown Content ─────────────────────────
const manualSections = [
  {
    title: '📱 Sincronización del Dispositivo',
    content: (
      <div className="space-y-4">
        <p className="text-slate-600">
          U-PAD conecta tu celular (Tutor) con el celular del niño colocado dentro de la cartuchera física. Sigue estos pasos para enlazarlos:
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-slate-600">
          <li>Abre la aplicación <strong>U-PAD</strong> en el celular del tutor e inicia sesión con tu cuenta.</li>
          <li>Abre la aplicación en el celular del niño y selecciona "Modo Receptor". Se generará un <strong>Código de Vinculación de 6 dígitos</strong>.</li>
          <li>En el portal web o en tu app de tutor, ve a la sección "Dispositivos" e introduce el código mostrado para completar el enlace.</li>
          <li>Una vez enlazados, el estado cambiará de <span className="text-amber-600 font-bold">esperando</span> a <span className="text-green-600 font-bold">vinculado</span>.</li>
        </ol>
      </div>
    )
  },
  {
    title: '🎒 Montaje Físico de la Cartuchera',
    content: (
      <div className="space-y-4">
        <p className="text-slate-600">
          Para garantizar la seguridad del celular del niño en el entorno escolar:
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-slate-600">
          <li>Abre el cierre principal de la cartuchera física U-PAD.</li>
          <li>Introduce el smartphone receptor en el compartimento acolchado antigolpes trasero.</li>
          <li>Asegura el teléfono usando la correa interna con velcro para evitar que se mueva.</li>
          <li>Cierra la tapa protectora. La pantalla quedará visible y 100% interactiva a través de la ventana táctil antirreflejo frontal.</li>
        </ol>
      </div>
    )
  },
  {
    title: '📅 Gestión de Rutinas y Pictogramas',
    content: (
      <div className="space-y-4">
        <p className="text-slate-600">
          Crea apoyos visuales y secuencias dinámicas para anticipar cambios de actividad:
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-slate-600">
          <li>En el panel de control, selecciona <strong>"Nueva Rutina"</strong>.</li>
          <li>Asigna un nombre (ej. "Jornada Mañana") y selecciona los pictogramas en orden cronológico (ej. Entrada ➡️ Matemática ➡️ Recreo).</li>
          <li>Si ocurre un imprevisto en el aula (ej. cambio de docente), edita la rutina y haz clic en <strong>Sincronizar</strong>. El cambio se reflejará al instante en la cartuchera del niño.</li>
        </ol>
      </div>
    )
  },
  {
    title: '📊 Registro de Comportamiento y Alertas',
    content: (
      <div className="space-y-4">
        <p className="text-slate-600">
          El sistema registra logs de interacción y niveles de estabilidad emocional:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-slate-600">
          <li><strong>Logs de pictogramas:</strong> Registra qué apoyos visuales consulta el niño con mayor frecuencia.</li>
          <li><strong>Alertas de crisis:</strong> Si el niño pulsa el botón de ayuda en la pantalla táctil de la cartuchera, recibirás una notificación de alerta inmediata.</li>
          <li><strong>Reporte de progreso:</strong> Visualiza gráficos de estabilidad semanal para analizar patrones y compartir reportes con terapeutas.</li>
        </ul>
      </div>
    )
  }
];

export default function UserPortal({ onViewChange }) {
  const [user,        setUser]        = useState(null);
  const [authMode,    setAuthMode]    = useState('login'); // 'login' | 'register'
  const [email,       setEmail]       = useState('');
  const [password,    setPassword]    = useState('');
  const [nombre,      setNombre]      = useState('');
  const [loading,     setLoading]     = useState(true);
  const [authError,   setAuthError]   = useState('');
  const [activeTab,   setActiveTab]   = useState('progreso'); // 'progreso' | 'rutinas' | 'dispositivos' | 'manual'

  // Firestore Data States
  const [routines,     setRoutines]     = useState([]);
  const [logs,         setLogs]         = useState([]);
  const [pairingCodes, setPairingCodes] = useState([]);
  const [newRoutine,   setNewRoutine]   = useState({ title: '', steps: '' });
  const [dbLoading,    setDbLoading]    = useState(false);
  const [dbMsg,        setDbMsg]        = useState('');

  // Mock data fallbacks for showcase
  const mockRoutines = [
    { id: '1', title: 'Rutina Escolar Mañana', steps: 'Llegada ➡️ Saludo ➡️ Clase Arte ➡️ Recreo', active: true },
    { id: '2', title: 'Rutina Tarde Hogar', steps: 'Almuerzo ➡️ Tarea ➡️ Juego libre ➡️ Baño', active: false }
  ];

  const mockLogs = [
    { timestamp: 'Hoy, 09:30 AM', actividadRelacionada: 'Clase de Matemáticas', estadoEmocional: 'Tranquilo' },
    { timestamp: 'Hoy, 10:15 AM', actividadRelacionada: 'Inglés', estadoEmocional: 'Alterado' },
    { timestamp: 'Ayer, 03:00 PM', actividadRelacionada: 'Almuerzo', estadoEmocional: 'Tranquilo' },
    { timestamp: 'Ayer, 11:00 AM', actividadRelacionada: 'Recreo', estadoEmocional: 'Ansioso' }
  ];

  const mockCodes = [
    { id: '117856', deviceId: '516a19807564ec96', estado: 'esperando' },
    { id: '130028', deviceId: '982b19287564fa12', estado: 'vinculado' }
  ];

  // Auth Listener
  useEffect(() => {
    let unsubscribeFirestore = null;
    const unsubscribeAuth = onAuthStateChanged(auth, (usr) => {
      setUser(usr);
      setLoading(false);
      if (usr) {
        unsubscribeFirestore = fetchFirestoreData(usr.uid);
      } else {
        if (unsubscribeFirestore) unsubscribeFirestore();
      }
    });
    return () => {
      unsubscribeAuth();
      if (unsubscribeFirestore) unsubscribeFirestore();
    };
  }, []);

  const fetchFirestoreData = (userId) => {
    setDbLoading(true);
    let isInitialLoad = true;

    // 1 & 2. Real-time fetch for deeply nested routines/logs
    const turns = ['MAÑANA', 'TARDE', 'NOCHE'];
    const days = ['LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SABADO', 'DOMINGO'];
    
    // We'll store the tasks for each turn-day combination
    const tasksMap = new Map();
    const unsubscribes = [];

    const recalculateDashboard = () => {
      const extractedLogs = [];
      const extractedRoutines = [];

      tasksMap.forEach((tasks, key) => {
        const [turnName, dayName] = key.split('-');
        
        extractedRoutines.push({
          id: key,
          title: `Rutina ${turnName} - ${dayName}`,
          steps: tasks.map(t => t.actividad).join(' ➡️ '),
          active: true
        });

        tasks.forEach(task => {
          if (task.emocionesPorDia) {
            Object.entries(task.emocionesPorDia).forEach(([diaKey, emocion]) => {
              extractedLogs.push({
                actividadRelacionada: task.actividad,
                estadoEmocional: emocion.toLowerCase(),
                timestamp: `${diaKey} - ${turnName}`,
                completed: task.estadosPorDia ? task.estadosPorDia[diaKey] : false
              });
            });
          }
        });
      });

      setRoutines(extractedRoutines);
      setLogs(extractedLogs);
      
      if (isInitialLoad) {
        setDbLoading(false);
        isInitialLoad = false;
      }
    };

    turns.forEach(turn => {
      days.forEach(day => {
        const docRef = doc(db, 'routines', userId, 'turns', turn, 'days', day);
        const unsub = onSnapshot(docRef, (docSnap) => {
          const key = `${turn}-${day}`;
          if (docSnap.exists() && docSnap.data().tasks) {
            tasksMap.set(key, docSnap.data().tasks);
          } else {
            tasksMap.delete(key);
          }
          recalculateDashboard();
        }, (err) => {
          console.error('Error in routine snapshot:', err);
        });
        unsubscribes.push(unsub);
      });
    });

    // 3. Real-time fetch for dispositivos_niños
    const qDevices = query(collection(db, 'dispositivos_niños'), where('padreId', '==', userId));
    const unsubDevices = onSnapshot(qDevices, (snapshot) => {
      const devicesList = snapshot.docs.map(docSnap => {
        const data = docSnap.data();
        let ts = data.ultimaActualizacion;
        if (ts && typeof ts.toDate === 'function') {
          ts = ts.toDate().toLocaleString();
        }
        return { id: docSnap.id, ...data, ultimaActualizacion: ts };
      });
      setPairingCodes(devicesList);
    }, (err) => {
      console.error('Error fetching devices:', err);
      setPairingCodes([]);
    });

    unsubscribes.push(unsubDevices);

    return () => {
      unsubscribes.forEach(unsub => unsub());
    };
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAuthError('');
    try {
      if (authMode === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        // Opcional: registrar en la colección 'users' de firestore
        try {
          await addDoc(collection(db, 'users'), {
            email,
            nombre,
            createdAt: serverTimestamp()
          });
        } catch (e) {
          console.error("Firestore user log failed: ", e);
        }
      }
    } catch (err) {
      setAuthError(err.message.includes('auth/invalid-credential') 
        ? 'Credenciales inválidas. Revisa tu correo y contraseña.' 
        : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  const handleAddRoutine = async (e) => {
    e.preventDefault();
    if (!newRoutine.title || !newRoutine.steps) return;
    setDbLoading(true);
    try {
      const routineData = {
        title: newRoutine.title,
        steps: newRoutine.steps,
        userId: user.uid,
        active: false,
        createdAt: new Date().toISOString()
      };
      await addDoc(collection(db, 'routines'), routineData);
      setRoutines(prev => [...prev, routineData]);
      setNewRoutine({ title: '', steps: '' });
      setDbMsg('¡Rutina creada con éxito!');
      setTimeout(() => setDbMsg(''), 3000);
    } catch (err) {
      console.error(err);
      // Fallback local
      setRoutines(prev => [...prev, { id: Date.now().toString(), ...newRoutine, active: false }]);
      setNewRoutine({ title: '', steps: '' });
    } finally {
      setDbLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-upad-bg">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-upad-blue"></div>
      </div>
    );
  }

  // --- Dynamic Dashboard Stats ---
  const statusCounts = logs.reduce((acc, log) => {
    const status = log.estadoEmocional || 'Tranquilo';
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});
  const chartData = Object.keys(statusCounts).map(k => ({ name: k, count: statusCounts[k] }));
  const STATUS_COLORS = { 
    'Tranquilo': '#22c55e', 'Ansioso': '#eab308', 'Alterado': '#ef4444',
    'feliz': '#22c55e', 'triste': '#3b82f6', 'enojado': '#ef4444', 'frustrado': '#f97316', 'calmado': '#10b981'
  };
  const totalLogs = logs.length;
  const isAnxiousStatus = (statusCounts['Alterado'] || 0) + (statusCounts['enojado'] || 0) + (statusCounts['frustrado'] || 0) > 0;

  return (
    <div className="min-h-screen bg-upad-bg pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header navigation bar inside portal */}
        <div className="flex justify-between items-center mb-8 border-b border-slate-200 pb-5">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <span>🎒</span> Portal de Padres U-PAD
            </h1>
            <p className="text-sm text-slate-500 mt-1">Monitorea y configura el andamiaje cognitivo de tu hijo.</p>
          </div>
          <button
            onClick={() => onViewChange('landing')}
            className="rounded-full bg-white border border-slate-300 px-5 py-2 text-sm font-medium text-black shadow-sm hover:bg-slate-50 transition-colors"
          >
            ← Volver a la Web
          </button>
        </div>

        {/* ─── UNAUTHENTICATED: LOGIN / REGISTER ───────────────────────── */}
        {!user ? (
          <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl p-8 sm:p-10 border border-slate-100 mt-10">
            <h2 className="text-2xl font-extrabold text-slate-950 text-center mb-2">
              {authMode === 'login' ? '🔑 Iniciar Sesión' : '📝 Crear Cuenta'}
            </h2>
            <p className="text-slate-500 text-sm text-center mb-8">
              Accede al dashboard para ver reportes y configurar rutinas.
            </p>

            {authError && (
              <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 font-semibold">
                ⚠️ {authError}
              </div>
            )}

            <form onSubmit={handleAuth} className="space-y-5">
              {authMode === 'register' && (
                <div>
                  <label className="block text-sm font-bold text-slate-700">Nombre</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. María González"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="mt-2 block w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-upad-blue sm:text-sm"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-slate-700">Correo Electrónico</label>
                <input
                  type="email"
                  required
                  placeholder="ejemplo@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 block w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-upad-blue sm:text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700">Contraseña</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-2 block w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-upad-blue sm:text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-4 rounded-full bg-blue-600 py-3.5 text-center text-base font-medium text-black shadow-md hover:bg-blue-700 hover:shadow-lg transition-all"
              >
                {authMode === 'login' ? 'Entrar →' : 'Registrarse y Entrar →'}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-slate-100 text-center text-sm">
              {authMode === 'login' ? (
                <p className="text-slate-600">
                  ¿No tienes una cuenta?{' '}
                  <button onClick={() => setAuthMode('register')} className="text-upad-blue font-bold hover:underline">
                    Regístrate aquí
                  </button>
                </p>
              ) : (
                <p className="text-slate-600">
                  ¿Ya tienes una cuenta?{' '}
                  <button onClick={() => setAuthMode('login')} className="text-upad-blue font-bold hover:underline">
                    Inicia sesión aquí
                  </button>
                </p>
              )}
            </div>
          </div>
        ) : (
          // ─── AUTHENTICATED: DASHBOARD PORTAL ───────────────────────
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Sidebar navigation */}
            <div className="lg:col-span-1 flex flex-col gap-2">
              <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm">
                <div className="text-center pb-5 mb-5 border-b border-slate-100">
                  <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mx-auto mb-3 font-bold">
                    {user.email.substring(0,2).toUpperCase()}
                  </div>
                  <p className="font-extrabold text-slate-900 text-sm truncate">{user.email}</p>
                  <p className="text-xs text-slate-400 mt-0.5">Tutor de U-PAD</p>
                </div>

                <div className="space-y-1">
                  {[
                    { id: 'progreso',    label: '📊 Progreso',       emoji: '📈' },
                    { id: 'rutinas',     label: '📅 Rutinas',        emoji: '📅' },
                    { id: 'dispositivos',label: '📱 Dispositivos',   emoji: '📱' },
                    { id: 'manual',      label: '📖 Manual Usuario', emoji: '📖' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full text-left rounded-xl px-4 py-3 text-sm font-semibold flex items-center gap-3 transition-colors ${
                        activeTab === tab.id
                          ? 'bg-blue-600 text-black shadow-sm'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span>{tab.emoji}</span> {tab.label}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full mt-6 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 py-2.5 text-xs font-bold transition-colors"
                >
                  🚪 Cerrar Sesión
                </button>
              </div>
            </div>

            {/* Central Dashboard Panel */}
            <div className="lg:col-span-3 space-y-6">

              {/* TAB 1: PROGRESS & BEHAVIORAL LOGS */}
              {activeTab === 'progreso' && (
                <div className="space-y-6">
                  {/* Status card */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total de Registros</p>
                      <p className="text-3xl font-extrabold text-slate-900 mt-2">{totalLogs}</p>
                      <p className="text-xs text-slate-500 mt-1">Actividades detectadas</p>
                    </div>
                    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Estado Dominante</p>
                      <p className="text-3xl font-extrabold text-slate-900 mt-2 capitalize">
                        {Object.keys(statusCounts).sort((a,b) => statusCounts[b] - statusCounts[a])[0] || 'N/A'}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">En el historial reciente</p>
                    </div>
                    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Nivel de Alerta</p>
                      <p className={`text-3xl font-extrabold mt-2 ${isAnxiousStatus ? 'text-red-600' : 'text-emerald-600'}`}>
                        {isAnxiousStatus ? 'Atención' : 'Estable'}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">Basado en episodios de crisis</p>
                    </div>
                  </div>

                  {/* Chart and Behavior logs container */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    
                    {/* Recharts Bar Chart */}
                    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col">
                      <h3 className="text-lg font-extrabold text-slate-900 mb-4">Frecuencia de Estados Emocionales</h3>
                      <div className="flex-1 w-full min-h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} allowDecimals={false} />
                            <Tooltip 
                              cursor={{fill: '#f8fafc'}}
                              contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                            />
                            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                              {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name] || '#3b82f6'} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Behavior logs list */}
                    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                      <h3 className="text-lg font-extrabold text-slate-900 mb-4 flex items-center gap-2">
                        <span>📝</span> Historial Detallado
                      </h3>
                      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                        {logs.map((log, index) => {
                          const isAlert = log.estadoEmocional === 'Alterado' || log.estadoEmocional === 'enojado' || log.estadoEmocional === 'frustrado';
                          const isAnx = log.estadoEmocional === 'Ansioso' || log.estadoEmocional === 'triste';
                          return (
                            <div
                              key={index}
                              className={`flex items-start gap-3 p-3 rounded-2xl border transition-colors ${
                                isAlert
                                  ? 'bg-red-50 border-red-100 text-red-900'
                                  : isAnx
                                  ? 'bg-amber-50 border-amber-100 text-amber-900'
                                  : 'bg-green-50 border-green-100 text-green-900'
                              }`}
                            >
                              <span className="text-xl mt-0.5">
                                {isAlert ? '🔴' : isAnx ? '🟡' : '🟢'}
                              </span>
                              <div className="flex-1">
                                <p className="text-sm font-semibold">
                                  Actividad: <span className="font-bold">{log.actividadRelacionada || 'No especificada'}</span>
                                </p>
                                <p className={`text-xs font-bold mt-0.5 capitalize ${isAlert ? 'text-red-600' : isAnx ? 'text-amber-600' : 'text-green-600'}`}>
                                  {log.estadoEmocional || 'feliz'}
                                </p>
                                <p className="text-xs text-slate-500 mt-1 font-mono">{log.timestamp}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: ROUTINES */}
              {activeTab === 'rutinas' && (
                <div className="space-y-6">
                  {/* Create routine form */}
                  <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                    <h3 className="text-xl font-extrabold text-slate-900 mb-2">Crear Nueva Rutina Dinámica</h3>
                    <p className="text-slate-400 text-xs mb-6">Esta información se sincroniza directamente con la cartuchera del niño.</p>

                    {dbMsg && (
                      <div className="mb-4 rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700 font-semibold">
                        ✅ {dbMsg}
                      </div>
                    )}

                    <form onSubmit={handleAddRoutine} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase">Título de la Rutina</label>
                        <input
                          type="text"
                          required
                          placeholder="Ej. Tarde en Casa"
                          value={newRoutine.title}
                          onChange={(e) => setNewRoutine({ ...newRoutine, title: e.target.value })}
                          className="mt-2 block w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-upad-blue sm:text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase">Secuencia de Pictogramas (separados por ➡️)</label>
                        <input
                          type="text"
                          required
                          placeholder="Ej. Tarea ➡️ Juego ➡️ Baño ➡️ Cena"
                          value={newRoutine.steps}
                          onChange={(e) => setNewRoutine({ ...newRoutine, steps: e.target.value })}
                          className="mt-2 block w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-upad-blue sm:text-sm"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={dbLoading}
                        className="rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-black shadow hover:bg-blue-700 transition-colors"
                      >
                        {dbLoading ? 'Guardando...' : 'Crear Rutina ➕'}
                      </button>
                    </form>
                  </div>

                  {/* Active routines list */}
                  <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                    <h3 className="text-xl font-extrabold text-slate-900 mb-6">Tus Rutinas Sincronizadas</h3>
                    <div className="space-y-4">
                      {routines.map((routine) => (
                        <div
                          key={routine.id}
                          className="flex justify-between items-center p-5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-extrabold text-slate-900 text-base">{routine.title}</h4>
                              {routine.active && (
                                <span className="rounded-full bg-green-100 text-green-700 text-xs px-2.5 py-0.5 font-bold">
                                  Activa en Cartuchera
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-slate-500 mt-2 font-mono bg-white px-3 py-1.5 rounded-xl border border-slate-200/60 inline-block">
                              {routine.steps}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: DEVICES & CONNECTION */}
              {activeTab === 'dispositivos' && (
                <div className="space-y-6">
                  <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                    <h3 className="text-xl font-extrabold text-slate-900 mb-2">
                      Dispositivos Vinculados de tu Hijo
                    </h3>
                    <p className="text-slate-400 text-xs mb-6">
                      Estos son los celulares de tu hijo que actualmente tienen la app U-PAD instalada y vinculada a tu cuenta.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {pairingCodes.length === 0 && (
                        <p className="text-sm text-slate-500 italic">No tienes dispositivos vinculados aún.</p>
                      )}
                      {pairingCodes.map((c) => (
                        <div key={c.id} className="p-6 rounded-2xl border border-slate-200 text-center relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-full h-1 bg-green-500"></div>
                          <p className="text-xs text-slate-400 uppercase font-semibold">Modelo del Celular</p>
                          <p className="text-2xl font-extrabold text-upad-blue mt-1 capitalize">{c.modelo || 'Desconocido'}</p>
                          
                          <div className="mt-4 flex flex-col items-center justify-center gap-1">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                              <span className="text-xs font-bold text-slate-500">Sincronizado</span>
                            </div>
                            <p className="text-[10px] text-slate-400">Última act: {c.ultimaActualizacion}</p>
                          </div>
                          
                          <div className="mt-3 pt-3 border-t border-slate-100 flex justify-center gap-4">
                            <div className="text-center">
                              <p className="text-[10px] font-bold text-slate-400 uppercase">Lat</p>
                              <p className="text-xs font-mono text-slate-600">{c.latitud}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-[10px] font-bold text-slate-400 uppercase">Lng</p>
                              <p className="text-xs font-mono text-slate-600">{c.longitud}</p>
                            </div>
                          </div>
                          <p className="text-[10px] text-slate-300 mt-3 truncate font-mono">ID: {c.id}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: USER MANUAL (MANUAL DE USUARIO) */}
              {activeTab === 'manual' && (
                <div className="space-y-6">
                  {/* Manual Introduction Card */}
                  <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-3xl p-8 border border-blue-100 shadow-sm">
                    <h3 className="text-2xl font-extrabold text-slate-900 mb-2">📖 Manual de Usuario U-PAD</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Este portal te ayuda a gestionar todo el ecosistema U-PAD. A continuación, encontrarás la guía paso a paso para padres y docentes.
                    </p>
                  </div>

                  {/* Manual sections grid */}
                  <div className="grid grid-cols-1 gap-6">
                    {manualSections.map((sec, i) => (
                      <div key={i} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                        <h4 className="text-lg font-extrabold text-slate-900 mb-4 border-b border-slate-100 pb-2">
                          {sec.title}
                        </h4>
                        {sec.content}
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
