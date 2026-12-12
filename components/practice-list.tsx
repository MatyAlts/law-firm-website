import { Plus } from "lucide-react"

const practiceAreas = {
  familia: {
    title: "Derecho de familia",
    description: "Consultas sobre cuidado personal, régimen de comunicación y alimentos.",
    services: ["Cuota alimentaria", "Violencia familiar", "Filiación y adopción"],
  },
  divorcios: {
    title: "Divorcios",
    description: "Acompañamiento en trámites de divorcio y cuestiones patrimoniales relacionadas.",
    services: ["Divorcio de común acuerdo", "Divorcio contencioso", "Liquidación de bienes", "Compensación económica"],
  },
  sucesiones: {
    title: "Sucesiones",
    description: "Asesoramiento para tramitar una herencia y resolver cuestiones de distribución de bienes.",
    services: ["Declaratoria de herederos", "Testamentos", "Planificación sucesoria", "División de herencia"],
  },
  transito: {
    title: "Accidentes de tránsito",
    description: "Asesoramiento en reclamos por accidentes y daños relacionados.",
    services: ["Reclamos a aseguradoras", "Lesiones", "Daño moral", "Incapacidad laboral"],
  },
  danos: {
    title: "Daños y perjuicios",
    description: "Evaluación de daños y asistencia en reclamos de responsabilidad civil.",
    services: ["Mala praxis médica", "Responsabilidad civil", "Daño moral", "Lucro cesante"],
  },
  laboral: {
    title: "Derecho laboral",
    description: "Consultas sobre relaciones laborales, desvinculaciones y reclamos.",
    services: ["Despidos", "Accidentes de trabajo", "Enfermedades profesionales", "Reclamos salariales"],
  },
  civil: {
    title: "Derecho civil",
    description: "Revisión de contratos y asistencia en conflictos vinculados a obligaciones y derechos.",
    services: ["Contratos civiles", "Derechos reales", "Obligaciones", "Mediación de conflictos"],
  },
  consumo: {
    title: "Defensa del consumidor",
    description: "Asesoramiento en reclamos por productos, servicios y relaciones de consumo.",
    services: ["Productos defectuosos", "Servicios deficientes", "Cláusulas abusivas", "Reclamos bancarios"],
  },
}

export function PracticeList({ featured = false }: { featured?: boolean }) {
  const areas = featured
    ? [practiceAreas.familia, practiceAreas.civil, practiceAreas.laboral]
    : Object.values(practiceAreas)

  return (
    <div className="practice-list">
      {areas.map(({ title, description, services }) => (
        <details key={title} name="areas-de-practica">
          <summary>{title}<Plus strokeWidth={1.65} aria-hidden="true" /></summary>
          <div className="practice-body">
            <p>{description}</p>
            {!featured && (
              <ul>{services.map((service) => <li key={service}>{service}</li>)}</ul>
            )}
          </div>
        </details>
      ))}
    </div>
  )
}
