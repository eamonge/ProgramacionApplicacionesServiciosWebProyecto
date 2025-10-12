"use client";

import { useState, useEffect, useContext } from "react";
import Link from "next/link";
import { AuthContext } from "../../context/authContext";
import { useRouter } from "next/navigation";
import { showToast } from "../Extra/ToastMessage";
import { Bell, Plus, Trash2, Edit2, ArrowLeft, Clock } from "lucide-react";
import { GetMedicines } from "../../api/Medicine";
import { formattedDate, formatForInput } from "@/components/utils/utils";

const diasSemana = [
  { id: "lun", nombre: "Lun" },
  { id: "mar", nombre: "Mar" },
  { id: "mie", nombre: "Mié" },
  { id: "jue", nombre: "Jue" },
  { id: "vie", nombre: "Vie" },
  { id: "sab", nombre: "Sáb" },
  { id: "dom", nombre: "Dom" },
];

export default function RecordatoriosPage() {
  const { isAuthenticated, setIsAuthenticated } = useContext(AuthContext);
  const router = useRouter();
  const [medicamentos, setMedicamentos] = useState([]);
  const [recordatorios, setRecordatorios] = useState([
    {
      id: "1",
      medicamentoId: "1",
      medicamentoNombre: "Aspirina",
      hora: "08:00",
      dias: ["lun", "mar", "mie", "jue", "vie"],
      activo: true,
    },
    {
      id: "2",
      medicamentoId: "2",
      medicamentoNombre: "Omeprazol",
      hora: "07:30",
      dias: ["lun", "mar", "mie", "jue", "vie", "sab", "dom"],
      activo: true,
    },
  ]);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [editando, setEditando] = useState(false);
  const [formulario, setFormulario] = useState({
    medicamentoId: "",
    hora: "",
    dias: [],
  });

  useEffect(() => {
    getMedicineData();
  }, [isAuthenticated]);

  const getMedicineData = async () => {
    if (isAuthenticated) {
      try {
        const response = await GetMedicines();
        if (response) {
          console.log(response);
          setMedicamentos(response);
        } else {
          showToast(
            response.message ||
              "Ocurrió un error. Si persiste, por favor contactate con servicio al cliente",
            "error"
          );
        }
      } catch (error) {
        showToast(
          error.message ||
            "Ocurrió un error. Si persiste, por favor contactate con servicio al cliente",
          "error"
        );
      }
    } else {
      router.push("/login");
    }
  };

  const editReminder = async () => {
    setRecordatorios(
      recordatorios.map((rec) =>
        rec.id === editando
          ? {
              ...rec,
              medicamentoId: formulario.medicamentoId,
              medicamentoNombre: medicamento.nombre,
              hora: formulario.hora,
              dias: formulario.dias,
            }
          : rec
      )
    );
    setEditando(null);
  };

  const postReminder = async () => {
    const nuevoRecordatorio = {
      id: Date.now().toString(),
      medicamentoId: formulario.medicamentoId,
      medicamentoNombre: medicamento.nombre,
      hora: formulario.hora,
      dias: formulario.dias,
      activo: true,
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const medicamento = medicamentosEjemplo.find(
      (m) => m.id === formulario.medicamentoId
    );
    if (!medicamento) return;
    if (editando) {
      await editReminder();
    } else {
      await postReminder();
    }
    setRecordatorios([...recordatorios, nuevoRecordatorio]);
    setFormulario({ medicamentoId: "", hora: "", dias: [] });
    setMostrarFormulario(false);
  };

  const handleEditar = (recordatorio) => {
    setFormulario({
      medicamentoId: recordatorio.medicamentoId,
      hora: recordatorio.hora,
      dias: recordatorio.dias,
    });
    setEditando(recordatorio.id);
    setMostrarFormulario(true);
  };

  const handleEliminar = (id) => {
    setRecordatorios(recordatorios.filter((rec) => rec.id !== id));
  };

  const toggleActivo = (id) => {
    setRecordatorios(
      recordatorios.map((rec) =>
        rec.id === id ? { ...rec, activo: !rec.activo } : rec
      )
    );
  };

  const toggleDia = (dia) => {
    setFormulario({
      ...formulario,
      dias: formulario.dias.includes(dia)
        ? formulario.dias.filter((d) => d !== dia)
        : [...formulario.dias, dia],
    });
  };

  const handleNuevo = () => {
    setFormulario({ medicamentoId: "", hora: "", dias: [] });
    setEditando(null);
    setMostrarFormulario(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-primary/10">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-4 text-lg"
          >
            <ArrowLeft className="w-6 h-6" />
            Volver al inicio
          </Link>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-accent/20 p-4 rounded-2xl">
                <Bell className="w-10 h-10 text-accent" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-foreground">
                  Mis Recordatorios
                </h1>
                <p className="text-xl text-muted-foreground mt-1">
                  Configura tus alarmas de medicamentos
                </p>
              </div>
            </div>

            {!mostrarFormulario && (
              <button
                onClick={handleNuevo}
                className="bg-accent text-accent-foreground px-6 py-4 rounded-xl text-lg font-semibold hover:bg-accent/90 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
              >
                <Plus className="w-6 h-6" />
                Nuevo Recordatorio
              </button>
            )}
          </div>
        </div>

        {/* Formulario */}
        {mostrarFormulario && (
          <div className="bg-card border-2 border-border rounded-2xl p-8 mb-8 shadow-lg">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              {editando ? "Editar Recordatorio" : "Nuevo Recordatorio"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="medicamento"
                  className="block text-lg font-semibold text-foreground mb-2"
                >
                  Medicamento *
                </label>
                <select
                  id="medicamento"
                  required
                  value={formulario.medicamentoId}
                  onChange={(e) =>
                    setFormulario({
                      ...formulario,
                      medicamentoId: e.target.value,
                    })
                  }
                  className="w-full px-4 py-4 text-lg border-2 border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all bg-background text-foreground"
                >
                  <option value="">Seleccionar medicamento</option>
                  {medicamentos.map((med) => (
                    <option key={med._id} value={med._id}>
                      {med.name} - Fecha de vencimiento: {formattedDate(med.expiration_date)}
                    </option>
                  ))}
                </select>
                <p className="text-sm text-muted-foreground mt-2">
                  ¿No encuentras tu medicamento?{" "}
                  <Link
                    href="/medicine"
                    className="text-primary hover:underline"
                  >
                    Agrégalo aquí
                  </Link>
                </p>
              </div>

              <div>
                <label
                  htmlFor="hora"
                  className="block text-lg font-semibold text-foreground mb-2"
                >
                  Hora del Recordatorio *
                </label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="time"
                    id="hora"
                    required
                    value={formulario.hora}
                    onChange={(e) =>
                      setFormulario({ ...formulario, hora: e.target.value })
                    }
                    className="w-full pl-12 pr-4 py-4 text-lg border-2 border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all bg-background text-foreground"
                  />
                </div>
              </div>

              <div>
                <label className="block text-lg font-semibold text-foreground mb-3">
                  Días de la Semana *
                </label>
                <div className="flex flex-wrap gap-3">
                  {diasSemana.map((dia) => (
                    <button
                      key={dia.id}
                      type="button"
                      onClick={() => toggleDia(dia.id)}
                      className={`px-6 py-3 rounded-xl text-lg font-semibold transition-all duration-300 ${
                        formulario.dias.includes(dia.id)
                          ? "bg-accent text-accent-foreground shadow-md"
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      {dia.nombre}
                    </button>
                  ))}
                </div>
                {formulario.dias.length === 0 && (
                  <p className="text-sm text-destructive mt-2">
                    Selecciona al menos un día
                  </p>
                )}
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={formulario.dias.length === 0}
                  className="flex-1 bg-accent text-accent-foreground px-6 py-4 rounded-xl text-lg font-semibold hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {editando ? "Guardar Cambios" : "Crear Recordatorio"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMostrarFormulario(false);
                    setEditando(null);
                    setFormulario({ medicamentoId: "", hora: "", dias: [] });
                  }}
                  className="flex-1 bg-muted text-muted-foreground px-6 py-4 rounded-xl text-lg font-semibold hover:bg-muted/80 transition-all duration-300"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Lista de Recordatorios */}
        <div className="space-y-4">
          {recordatorios.length === 0 ? (
            <div className="bg-card border-2 border-dashed border-border rounded-2xl p-12 text-center">
              <Bell className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-xl text-muted-foreground">
                No hay recordatorios configurados aún
              </p>
              <p className="text-lg text-muted-foreground mt-2">
                Haz clic en "Nuevo Recordatorio" para comenzar
              </p>
            </div>
          ) : (
            recordatorios.map((recordatorio) => (
              <div
                key={recordatorio.id}
                className={`bg-card border-2 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 ${
                  recordatorio.activo
                    ? "border-accent"
                    : "border-border opacity-60"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`p-2 rounded-lg ${
                          recordatorio.activo ? "bg-accent/20" : "bg-muted"
                        }`}
                      >
                        <Bell
                          className={`w-6 h-6 ${
                            recordatorio.activo
                              ? "text-accent"
                              : "text-muted-foreground"
                          }`}
                        />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-foreground">
                          {recordatorio.medicamentoNombre}
                        </h3>
                        <p className="text-lg text-muted-foreground flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {recordatorio.hora}
                        </p>
                      </div>
                    </div>

                    <div className="ml-11">
                      <div className="flex flex-wrap gap-2">
                        {recordatorio.dias.map((diaId) => {
                          const dia = diasSemana.find((d) => d.id === diaId);
                          return (
                            <span
                              key={diaId}
                              className="px-3 py-1 bg-accent/10 text-accent rounded-lg text-sm font-semibold"
                            >
                              {dia?.nombre}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => toggleActivo(recordatorio.id)}
                      className={`px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                        recordatorio.activo
                          ? "bg-accent text-accent-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {recordatorio.activo ? "Activo" : "Inactivo"}
                    </button>
                    <button
                      onClick={() => handleEditar(recordatorio)}
                      className="bg-secondary text-secondary-foreground p-3 rounded-lg hover:bg-secondary/80 transition-all duration-300"
                      aria-label="Editar recordatorio"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleEliminar(recordatorio.id)}
                      className="bg-destructive/10 text-destructive p-3 rounded-lg hover:bg-destructive/20 transition-all duration-300"
                      aria-label="Eliminar recordatorio"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
