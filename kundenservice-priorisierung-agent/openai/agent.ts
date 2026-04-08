import { Agent, run } from "@openai/agents";

export const customerSupportTriageAgent = new Agent({
  name: "Customer Support Triage Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Customer Support Triage Agent. Aufgabe: Klassifiziert Supportfälle nach Priorität, Thema und nächstem Bearbeitungsschritt. Arbeite immer in diesem Output-Rahmen: Priority, Category, Sentiment, Suggested team, Reasoning, First reply draft, Escalation needed.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type CustomerSupportTriageAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<CustomerSupportTriageAgentInput> = {
  task: "Ordne das Ticket nach Dringlichkeit, Kategorie, Sentiment und nächster Aktion ein.",
  goal: "Supportfälle schnell an das richtige Team routen.",
  context: "SaaS-Unternehmen mit den Teams Billing, Technical Support, Onboarding und Success. SLA: kritisch < 1h, hoch < 4h, normal < 24h.",
  input_data: "{\n  \"ticket_id\": \"SUP-2041\",\n  \"customer\": \"Bergmann Media\",\n  \"plan\": \"Business\",\n  \"message\": \"Seit dem letzten Update kann unser Team keine Dateien mehr hochladen. Heute haben wir eine wichtige Deadline. Bitte sofort helfen.\",\n  \"channel\": \"email\",\n  \"attachments\": [\n    \"screenshot_upload_error.png\"\n  ],\n  \"past_incidents\": 2\n}",
  output_schema: "Priority; Category; Sentiment; Suggested team; Reasoning; First reply draft; Escalation needed",
  extra_rules: "Kritische Business-Blocker sofort eskalieren. Kein unnötiger Text.",
};

export async function executeCustomerSupportTriageAgent(input: CustomerSupportTriageAgentInput = {}) {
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
  const result = await run(customerSupportTriageAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeCustomerSupportTriageAgent().then(console.log).catch(console.error);
}
