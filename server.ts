import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check API
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", app: "Espacio Público" });
  });

  // AI Diagnostic API for Nonprofits
  app.post("/api/diagnosis", async (req, res) => {
    const { orgName, orgType, mainChallenge, description, annualBudget } = req.body;

    if (!orgName || !mainChallenge) {
      return res.status(400).json({ error: "Parámetros incompletos" });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `Actúa como un Consultor Senior de Estrategia Institucional y Procuración de Fondos para la empresa ESPACIO PÚBLICO.
Un líder de la organización social "${orgName}" (Tipo: ${orgType || "ONG"}, Presupuesto aproximado: ${annualBudget || "No especificado"}) nos solicita un pre-diagnóstico.
Su principal desafío señalado es: "${mainChallenge}".
Detalles adicionales proporcionados: "${description || "Ninguno"}".

Proporciona un pre-diagnóstico estratégico conciso en formato JSON con la siguiente estructura:
{
  "summary": "1-2 oraciones directas sobre la causa raíz del desafío en organizaciones sociales.",
  "rootCauseAnalysis": ["Punto 1 sobre por qué ocurre estructuralmente", "Punto 2", "Punto 3"],
  "strategicRoadmap": [
    { "phase": "Fase 1: Inmediata (0-30 días)", "action": "Acción estratégica enfocada" },
    { "phase": "Fase 2: Consolidación (30-90 días)", "action": "Acción de sostenibilidad/sistema" },
    { "phase": "Fase 3: Escalabilidad (90+ días)", "action": "Acción de impacto amplificado" }
  ],
  "recommendedCenter": "Nombre del Centro de Solución de Espacio Público recomendado",
  "sessionObjective": "El objetivo clave a definir durante la Sesión Estratégica presencial/virtual."
}`;

        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
          },
        });

        const text = response.text;
        if (text) {
          const parsed = JSON.parse(text);
          return res.json({ success: true, diagnosis: parsed });
        }
      }

      // Fallback deterministic diagnostic if API key is not configured
      const fallbackDiagnosis = getFallbackDiagnosis(mainChallenge, orgName);
      return res.json({ success: true, diagnosis: fallbackDiagnosis });
    } catch (err: any) {
      console.error("Error in AI diagnosis handler:", err?.message || err);
      const fallbackDiagnosis = getFallbackDiagnosis(mainChallenge, orgName);
      return res.json({ success: true, diagnosis: fallbackDiagnosis });
    }
  });

  // Booking API endpoint
  app.post("/api/booking", (req, res) => {
    const { name, email, phone, orgName, orgType, challenge, date, time, notes } = req.body;

    if (!name || !email || !orgName || !date || !time) {
      return res.status(400).json({ error: "Faltan campos obligatorios para agendar la sesión" });
    }

    const bookingId = "EP-" + Math.floor(100000 + Math.random() * 900000);
    const bookingDetails = {
      id: bookingId,
      name,
      email,
      phone,
      orgName,
      orgType,
      challenge,
      date,
      time,
      notes,
      createdAt: new Date().toISOString(),
      status: "Confirmada",
      location: "Videoconferencia Estratégica (Google Meet)",
      meetLink: `https://meet.google.com/espacio-publico-${bookingId.toLowerCase()}`,
    };

    return res.json({
      success: true,
      message: "Sesión agendada exitosamente",
      booking: bookingDetails,
    });
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

function getFallbackDiagnosis(challenge: string, orgName: string) {
  const challengeMap: Record<string, any> = {
    "recursos": {
      summary: `La limitación de recursos en ${orgName} generalmente deriva de depender de fuentes transitorias sin un modelo de donantes recurrentes diversificado.`,
      rootCauseAnalysis: [
        "Falta de un embudo de conversión institucional (Inbound Fundraising).",
        "Alta dependencia de convocatorias gubernamentales o eventos esporádicos.",
        "Inexistencia de un esquema formal de retención y fidelización de donantes individuales."
      ],
      strategicRoadmap: [
        { phase: "Fase 1 (0-30 días)", action: "Auditoría de base de datos actual y diseño de propuesta de valor de donación recurrente." },
        { phase: "Fase 2 (30-90 días)", action: "Lanzamiento de campaña de Inbound Fundraising y optimización del portal web de recaudación." },
        { phase: "Fase 3 (90+ días)", action: "Implementación de programa corporativo de Alianzas con Causa y automatización de agradecimientos." }
      ],
      recommendedCenter: "Recursos y Sostenibilidad Financiera",
      sessionObjective: "Diseñar la hoja de ruta para construir un flujo de ingresos recurrentes no etiquetados."
    },
    "credibilidad": {
      summary: `La falta de tracción con empresas radica en presentar la organización como un peticionario en lugar de un socio de impacto medible.`,
      rootCauseAnalysis: [
        "Ausencia de reportes de impacto alineados a métricas ESG/RSE de la industria corporativa.",
        "Identidad e institucionalidad digital desactualizada o poco rigurosa.",
        "Falta de materiales ejecutivos de prospección (Dossier B2B)."
      ],
      strategicRoadmap: [
        { phase: "Fase 1 (0-30 días)", action: "Rediseño de la narrativa institucional y arquitectura del sitio de transparencia." },
        { phase: "Fase 2 (30-90 días)", action: "Estructuración de Dossier Corporativo con indicadores cuantificables de retorno social." },
        { phase: "Fase 3 (90+ días)", action: "Mapeo de prospección B2B e inicio de mesas de trabajo con aliados estratégicos." }
      ],
      recommendedCenter: "Credibilidad e Institucionalidad Corporativa",
      sessionObjective: "Transformar el discurso de solicitud de donativo en una propuesta de alianza empresarial estructurada."
    },
    "voluntarios": {
      summary: `Atraer voluntariado comprometido requiere pasar de convocatorias abiertas a experiencias de valor con propósito claro y onboarding automatizado.`,
      rootCauseAnalysis: [
        "Falta de perfiles claros de rol de voluntariado y metas de desempeño.",
        "Procesos manuales de registro que ahuyentan a los candidatos calificados.",
        "Deficiente reconocimiento y seguimiento de la comunidad activa."
      ],
      strategicRoadmap: [
        { phase: "Fase 1 (0-30 días)", action: "Mapeo de necesidades operativas y diseño de jornadas de voluntariado de alto impacto." },
        { phase: "Fase 2 (30-90 días)", action: "Implementación de landing page automatizada con onboarding directo." },
        { phase: "Fase 3 (90+ días)", action: "Construcción de programa de embajadores comunitarios y gamificación de incentivos." }
      ],
      recommendedCenter: "Voluntariado y Comunidad Comprometida",
      sessionObjective: "Activar un sistema automatizado de atracción, filtrado y fidelización de talento voluntario."
    },
    "visibilidad": {
      summary: `Hacer un gran trabajo sin visibilidad responde a comunicar actividades en lugar de historias de transformación humana.`,
      rootCauseAnalysis: [
        "Canales digitales desalineados de los tomadores de decisiones y donantes estratégicos.",
        "Falta de un sistema de Storytelling basado en evidencias reales del campo.",
        "Comunicación reactiva sin estrategia editorial ni posicionamiento institucional."
      ],
      strategicRoadmap: [
        { phase: "Fase 1 (0-30 días)", action: "Definición de pilares narrativos e identidad de marca contemporánea." },
        { phase: "Fase 2 (30-90 días)", action: "Producción de piezas audiovisuales testimoniales y campaña de alcance multicanal." },
        { phase: "Fase 3 (90+ días)", action: "Estrategia de relaciones públicas con medios clave y boletín de liderazgo de opinión." }
      ],
      recommendedCenter: "Visibilidad y Storytelling Estratégico",
      sessionObjective: "Posicionar el trabajo de la organización ante las audiencias correctas para multiplicar su alcance."
    },
    "automatizacion": {
      summary: `El desgaste administrativo ocurre por operar procesos repetitivos manualmente que drenan el tiempo del equipo ejecutivo.`,
      rootCauseAnalysis: [
        "Uso de hojas de cálculo aisladas en lugar de un CRM social centralizado.",
        "Procesos manuales de recibos de donación, correos de seguimiento y reportes.",
        "Falta de herramientas de Inteligencia Artificial para síntesis e informes."
      ],
      strategicRoadmap: [
        { phase: "Fase 1 (0-30 días)", action: "Auditoría de flujos de trabajo y mapeo de cuellos de botella operativos." },
        { phase: "Fase 2 (30-90 días)", action: "Migración e integración de CRM con automatizaciones de correo y seguimiento." },
        { phase: "Fase 3 (90+ días)", action: "Capacitación en agentes de IA para redacción de proyectos y minutas ejecutivas." }
      ],
      recommendedCenter: "Automatización y Eficiencia Operativa con IA",
      sessionObjective: "Liberar hasta un 40% del tiempo operativo del equipo para enfocarlo en trabajo directo de impacto."
    }
  };

  const defaultKey = challenge.toLowerCase().includes("recurso") ? "recursos"
    : challenge.toLowerCase().includes("empresa") || challenge.toLowerCase().includes("confia") || challenge.toLowerCase().includes("credibilidad") ? "credibilidad"
    : challenge.toLowerCase().includes("voluntari") ? "voluntarios"
    : challenge.toLowerCase().includes("conoce") || challenge.toLowerCase().includes("visibilid") ? "visibilidad"
    : challenge.toLowerCase().includes("tiempo") || challenge.toLowerCase().includes("admin") || challenge.toLowerCase().includes("auto") ? "automatizacion"
    : "recursos";

  return challengeMap[defaultKey] || challengeMap["recursos"];
}

startServer();
