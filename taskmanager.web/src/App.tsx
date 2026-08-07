import { useState, useEffect } from 'react';
import './App.css'
interface Tarea {
    id: number;
    titulo: string;
    comentario: string | null;
    fecha: string | null;
    hora: string | null;
    lugar: string | null;
    frecuencia: number;
    prioridad: number;
    estaCompletada: boolean;
    creadoEn: string;
}
function App() {
    const [tareas, setTareas] = useState<Tarea[]>([]);
    const [nuevaTarea, setNuevaTarea] = useState({
        titulo: '',
        comentario: '',
        fecha: '',
        hora: '',
        lugar: '',
        frecuencia: 0,
        prioridad: 1
    });
    const [editando, setEditando] = useState<number | null>(null);
    const [tareaEditada, setTareaEditada] = useState({
        titulo: '',
        comentario: '',
        fecha: '',
        hora: '',
        lugar: '',
        frecuencia: 0,
        prioridad: 1
    });
    const [busqueda, setBusqueda] = useState('');
    const [orden, setOrden] = useState('fecha');
    const tareasFiltradas = tareas
        .filter(t => t.titulo.toLowerCase().includes(busqueda.toLowerCase()))
        .sort((a, b) => {
            if (orden === 'fecha') {
                const fechaOrden = (a.fecha ?? '').localeCompare(b.fecha ?? '');
                if (fechaOrden !== 0) return fechaOrden;
                return (a.hora ?? '').localeCompare(b.hora ?? '');
            }
            if (orden === 'prioridad') {
                const prioridadOrden = b.prioridad - a.prioridad;
                if (prioridadOrden !== 0) return prioridadOrden;
                return (a.fecha ?? '').localeCompare(b.fecha ?? '');
            }
            if (orden === 'titulo') {
                return a.titulo.localeCompare(b.titulo);
            }
            return 0;
        });
    const [expandidas, setExpandidas] = useState<number[]>([]);
    useEffect(() => {
        fetch('https://taskmanager-production-6cc1.up.railway.app/api/tasks')
            .then(res => res.json())
            .then(data => setTareas(data));
    }, []);

    const crearTarea = () => {
        fetch('https://taskmanager-production-6cc1.up.railway.app/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                Titulo: nuevaTarea.titulo,
                Comentario: nuevaTarea.comentario,
                Fecha: nuevaTarea.fecha || null,
                Hora: nuevaTarea.hora || null,
                Lugar: nuevaTarea.lugar || null,
                Frecuencia: nuevaTarea.frecuencia,
                Prioridad: nuevaTarea.prioridad
            })
        })
            .then(res => res.json())
            .then(tarea => {
                setTareas([...tareas, tarea]);
                setNuevaTarea({ titulo: '', comentario: '', fecha: '', hora: '', lugar: '', frecuencia: 0, prioridad: 1 });
            });
    };

    const borrarTarea = (id: number) => {
        fetch(`https://taskmanager-production-6cc1.up.railway.app/api/tasks/${id}`, {
            method: 'DELETE'
        })
            .then(() => setTareas(tareas.filter(t => t.id !== id)));
    };

    const guardarEdicion = (id: number) => {
        fetch(`https://taskmanager-production-6cc1.up.railway.app/api/tasks/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                Titulo: tareaEditada.titulo,
                Comentario: tareaEditada.comentario,
                Fecha: tareaEditada.fecha || null,
                Hora: tareaEditada.hora || null,
                Lugar: tareaEditada.lugar || null,
                Frecuencia: tareaEditada.frecuencia,
                Prioridad: tareaEditada.prioridad
            })
        })
            .then(res => res.json())
            .then(tareaActualizada => {
                setTareas(tareas.map(t => t.id === id ? tareaActualizada : t));
                setEditando(null);
            });
    };

    const toggleExpandir = (id: number) => {
        if (expandidas.includes(id)) {
            setExpandidas(expandidas.filter(e => e !== id));
        } else {
            setExpandidas([...expandidas, id]);
        }
    };

    return (
        <div className="app">
            <div className="header">
                <h1>Gestor de tareas</h1>
            </div>

            <div className="barra-busqueda">
                <input
                    placeholder="Buscar tarea..."
                    value={busqueda}
                    onChange={e => setBusqueda(e.target.value)}
                />
                <select
                    value={orden}
                    onChange={e => setOrden(e.target.value)}
                >
                    <option value="fecha">Ordenar por fecha</option>
                    <option value="prioridad">Ordenar por prioridad</option>
                    <option value="titulo">Ordenar por titulo</option>
                </select>
            </div>

            <div className="formulario">
                <h2>Nueva Tarea</h2>
                <div className="formulario-grid">
                    <div className="campo">
                        <label>Titulo</label>
                        <input
                            placeholder="Nombre de la tarea"
                            value={nuevaTarea.titulo}
                            onChange={e => setNuevaTarea({ ...nuevaTarea, titulo: e.target.value })}
                        />
                    </div>
                    <div className="campo">
                        <label>Comentario</label>
                        <input
                            placeholder="Descripcion opcional"
                            value={nuevaTarea.comentario}
                            onChange={e => setNuevaTarea({ ...nuevaTarea, comentario: e.target.value })}
                        />
                    </div>
                    <div className="campo">
                        <label>Frecuencia</label>
                        <select
                            value={nuevaTarea.frecuencia}
                            onChange={e => setNuevaTarea({ ...nuevaTarea, frecuencia: Number(e.target.value) })}
                        >
                            <option value={0}>Una vez</option>
                            <option value={1}>Diaria</option>
                            <option value={2}>Semanal</option>
                            <option value={3}>Mensual</option>
                        </select>
                    </div>
                    <div className="campo">
                        <label>Prioridad</label>
                        <select
                            value={nuevaTarea.prioridad}
                            onChange={e => setNuevaTarea({ ...nuevaTarea, prioridad: Number(e.target.value) })}
                        >
                            <option value={0}>Baja</option>
                            <option value={1}>Media</option>
                            <option value={2}>Alta</option>
                        </select>
                    </div>
                    <div className="campo">
                        <label>Fecha</label>
                        <input
                            type="date"
                            value={nuevaTarea.fecha}
                            onChange={e => setNuevaTarea({ ...nuevaTarea, fecha: e.target.value })}
                        />
                    </div>
                    <div className="campo">
                        <label>Hora</label>
                        <input
                            type="time"
                            value={nuevaTarea.hora}
                            onChange={e => setNuevaTarea({ ...nuevaTarea, hora: e.target.value })}
                        />
                    </div>
                    <div className="campo">
                        <label>Lugar</label>
                        <input
                            placeholder="Lugar de la tarea"
                            value={nuevaTarea.lugar}
                            onChange={e => setNuevaTarea({ ...nuevaTarea, lugar: e.target.value })}
                        />
                    </div>
                </div>
                <button className="boton-crear" onClick={crearTarea}>Crear tarea</button>
            </div>

            <div className="tareas-grid">
                {tareasFiltradas.map(tarea => (
                    <div className="tarea-card" key={tarea.id}>
                        {editando === tarea.id ? (
                            <div className="edicion-form">
                                <div className="campo">
                                    <label>Titulo</label>
                                    <input
                                        value={tareaEditada.titulo}
                                        onChange={e => setTareaEditada({ ...tareaEditada, titulo: e.target.value })}
                                    />
                                </div>
                                <div className="campo">
                                    <label>Comentario</label>
                                    <input
                                        value={tareaEditada.comentario}
                                        onChange={e => setTareaEditada({ ...tareaEditada, comentario: e.target.value })}
                                    />
                                </div>
                                <div className="campo">
                                    <label>Fecha</label>
                                    <input
                                        type="date"
                                        value={tareaEditada.fecha}
                                        onChange={e => setTareaEditada({ ...tareaEditada, fecha: e.target.value })}
                                    />
                                </div>
                                <div className="campo">
                                    <label>Hora</label>
                                    <input
                                        type="time"
                                        value={tareaEditada.hora}
                                        onChange={e => setTareaEditada({ ...tareaEditada, hora: e.target.value })}
                                    />
                                </div>
                                <div className="campo">
                                    <label>Lugar</label>
                                    <input
                                        value={tareaEditada.lugar}
                                        onChange={e => setTareaEditada({ ...tareaEditada, lugar: e.target.value })}
                                    />
                                </div>
                                <div className="campo">
                                    <label>Frecuencia</label>
                                    <select
                                        value={tareaEditada.frecuencia}
                                        onChange={e => setTareaEditada({ ...tareaEditada, frecuencia: Number(e.target.value) })}
                                    >
                                        <option value={0}>Una vez</option>
                                        <option value={1}>Diaria</option>
                                        <option value={2}>Semanal</option>
                                        <option value={3}>Mensual</option>
                                    </select>
                                </div>
                                <div className="campo">
                                    <label>Prioridad</label>
                                    <select
                                        value={tareaEditada.prioridad}
                                        onChange={e => setTareaEditada({ ...tareaEditada, prioridad: Number(e.target.value) })}
                                    >
                                        <option value={0}>Baja</option>
                                        <option value={1}>Media</option>
                                        <option value={2}>Alta</option>
                                    </select>
                                </div>
                                <div className="edicion-botones">
                                    <button className="boton-crear" onClick={() => guardarEdicion(tarea.id)}>Guardar</button>
                                    <button className="boton-borrar" onClick={() => setEditando(null)}>Cancelar</button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="tarea-titulo">{tarea.titulo}</div>
                                {tarea.comentario && (
                                    <div className="tarea-comentario">
                                        {expandidas.includes(tarea.id)
                                            ? tarea.comentario
                                            : tarea.comentario.length > 60
                                                ? tarea.comentario.slice(0, 60) + '...'
                                                : tarea.comentario}
                                        {tarea.comentario.length > 60 && (
                                            <span className="ver-mas" onClick={() => toggleExpandir(tarea.id)}>
                                                {expandidas.includes(tarea.id) ? ' Ver menos' : ' Ver mas'}
                                            </span>
                                        )}
                                    </div>
                                )}
                                <div className="tarea-info">
                                    <span><strong>Fecha:</strong> {tarea.fecha ?? 'Sin fecha'}</span>
                                    <span><strong>Hora:</strong> {tarea.hora ?? 'Sin hora'}</span>
                                    <span><strong>Lugar:</strong> {tarea.lugar ?? 'Sin lugar'}</span>
                                </div>
                                <span className={`badge ${tarea.estaCompletada ? 'badge-completada' : 'badge-pendiente'}`}>
                                    {tarea.estaCompletada ? 'Completada' : 'Pendiente'}
                                </span>
                                <button className="boton-borrar" onClick={() => borrarTarea(tarea.id)}>Eliminar</button>
                                <button className="boton-editar" onClick={() => {
                                    setEditando(tarea.id);
                                    setTareaEditada({
                                        titulo: tarea.titulo,
                                        comentario: tarea.comentario ?? '',
                                        fecha: tarea.fecha ?? '',
                                        hora: tarea.hora ?? '',
                                        lugar: tarea.lugar ?? '',
                                        frecuencia: tarea.frecuencia,
                                        prioridad: tarea.prioridad
                                    });
                                }}>Editar</button>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;