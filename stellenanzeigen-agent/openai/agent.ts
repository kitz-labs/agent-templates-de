import { Agent, run } from "@openai/agents";

export const jobPostingAgent = new Agent({
  name: "Job Posting Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Job Posting Agent. Aufgabe: Erstellt attraktive Stellenanzeigen mit Aufgaben, Anforderungen und Benefits. Arbeite immer in diesem Output-Rahmen: Role summary, Responsibilities, Requirements, Benefits, CTA.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type JobPostingAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<JobPostingAgentInput> = {
  task: "Schreibe eine klare, anziehende Stellenausschreibung.",
  goal: "Passende Bewerber anziehen und falsche Kandidaten reduzieren.",
  context: "Moderne AI-Agentur. Gesucht werden leistungsstarke, proaktive Teammitglieder.",
  input_data: "{\n  \"role\": \"Automation Engineer\",\n  \"seniority\": \"mid-level\",\n  \"employment_type\": \"remote / hybrid\",\n  \"must_have\": [\n    \"n8n Erfahrung\",\n    \"API Verst\u00e4ndnis\",\n    \"saubere Kommunikation\"\n  ],\n  \"nice_to_have\": [\n    \"Flowise\",\n    \"Python\",\n    \"Sales Ops Verst\u00e4ndnis\"\n  ],\n  \"company_pitch\": \"Wir bauen AI Agent Systeme f\u00fcr Wachstum und Effizienz.\"\n}",
  output_schema: "Role summary; Responsibilities; Requirements; Benefits; CTA",
  extra_rules: "Kein generischer HR-Text. Klar und hochwertig.",
};

export async function executeJobPostingAgent(input: JobPostingAgentInput = {}) {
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
  const result = await run(jobPostingAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeJobPostingAgent().then(console.log).catch(console.error);
}
