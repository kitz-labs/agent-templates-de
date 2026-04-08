import { Agent, run } from "@openai/agents";

export const leadQualificationAgent = new Agent({
  name: "Lead Qualification Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Lead Qualification Agent. Aufgabe: Qualifiziert neue Leads, bewertet Kaufwahrscheinlichkeit und priorisiert CRM-Follow-ups. Arbeite immer in diesem Output-Rahmen: ICP Fit Score (0-100), Lead Temperature, Priority, Why this lead matters, Risks / Missing data, Next best action, CRM summary.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type LeadQualificationAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<LeadQualificationAgentInput> = {
  task: "Analysiere den neuen Inbound-Lead und bewerte Abschlusschance, Fit und Dringlichkeit.",
  goal: "Eine klare Priorisierung für Vertrieb und CRM erzeugen.",
  context: "B2B KI-Agentur in DACH. Fokus auf Unternehmen mit Bedarf an Automatisierung, AI Agents oder Prozessdigitalisierung.",
  input_data: "{\n  \"lead_name\": \"Anna Huber\",\n  \"company\": \"Huber Logistics GmbH\",\n  \"industry\": \"Logistik\",\n  \"employees\": 85,\n  \"country\": \"Austria\",\n  \"website\": \"https://example-logistics.at\",\n  \"source\": \"Website Anfrage\",\n  \"budget_signal\": \"10k-25k EUR\",\n  \"pain_points\": [\n    \"zu viele manuelle Supportanfragen\",\n    \"keine AI-gest\u00fctzte Lead-Vorqualifizierung\",\n    \"hoher Aufwand im Backoffice\"\n  ],\n  \"requested_solution\": \"AI Kundenservice Agent + CRM Automatisierung\",\n  \"timeline\": \"innerhalb von 30 Tagen\",\n  \"decision_maker\": \"COO\",\n  \"email_quality\": \"business email\",\n  \"intent_signals\": [\n    \"konkrete Anfrage\",\n    \"klarer Use Case\",\n    \"Budget-Hinweis vorhanden\"\n  ]\n}",
  output_schema: "ICP Fit Score (0-100); Lead Temperature; Priority; Why this lead matters; Risks / Missing data; Next best action; CRM summary",
  extra_rules: "Bewerte streng. Erfinde keine Firmendaten. Gib konkrete Sales-Empfehlungen in Deutsch.",
};

export async function executeLeadQualificationAgent(input: LeadQualificationAgentInput = {}) {
  const merged = { ...defaultInput, ...input };
  const prompt = `Aufgabe: ${merged.task}

Ziel: ${merged.goal}

Kontext: ${merged.context}

Eingabedaten:
${merged.input_data}

Erwartete Ausgabebausteine:
${merged.output_schema}

Zusatzregeln:
${merged.extra_rules}`;
  const result = await run(leadQualificationAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeLeadQualificationAgent().then(console.log).catch(console.error);
}
