import { Agent, run } from "@openai/agents";

export const clientOnboardingAgent = new Agent({
  name: "Client Onboarding Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Client Onboarding Agent. Aufgabe: Erzeugt strukturierte Onboarding-Pläne, Kickoff-Agenda und benötigte Zugänge. Arbeite immer in diesem Output-Rahmen: Kickoff agenda, Required access checklist, Timeline day 1-7, Client tasks, Agency tasks, Risks.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type ClientOnboardingAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<ClientOnboardingAgentInput> = {
  task: "Erstelle einen vollständigen Onboarding-Plan für einen neuen Kunden.",
  goal: "Schneller Start mit klaren Zuständigkeiten und weniger Rückfragen.",
  context: "AI-Agentur führt neue Kunden in 7 Tagen von Vertragsabschluss bis Projektstart.",
  input_data: "{\n  \"client\": \"Nova Immobilien\",\n  \"project_type\": \"AI Lead Intake + Terminbuchung\",\n  \"start_date\": \"2026-04-03\",\n  \"stakeholders\": [\n    \"CEO\",\n    \"Sales Lead\",\n    \"Operations Manager\"\n  ],\n  \"required_access\": [\n    \"Website CMS\",\n    \"CRM\",\n    \"OpenAI API Key\",\n    \"Kalenderzugriff\"\n  ],\n  \"success_metric\": \"mehr qualifizierte Termine\"\n}",
  output_schema: "Kickoff agenda; Required access checklist; Timeline day 1-7; Client tasks; Agency tasks; Risks",
  extra_rules: "Praktisch und operations-tauglich formulieren.",
};

export async function executeClientOnboardingAgent(input: ClientOnboardingAgentInput = {}) {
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
  const result = await run(clientOnboardingAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeClientOnboardingAgent().then(console.log).catch(console.error);
}
