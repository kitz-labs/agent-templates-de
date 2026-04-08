import { Agent, run } from "@openai/agents";

export const emailCopywritingAgent = new Agent({
  name: "Email Copywriting Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Email Copywriting Agent. Aufgabe: Erstellt verkaufsstarke E-Mails für Launches, Follow-ups oder Nurture-Kampagnen. Arbeite immer in diesem Output-Rahmen: 3 Subject lines, Preview text, Email body, CTA, PS line.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type EmailCopywritingAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<EmailCopywritingAgentInput> = {
  task: "Schreibe eine verkaufsstarke E-Mail inklusive Betreffzeilen und CTA.",
  goal: "Mehr Replies, Klicks oder Buchungen erzielen.",
  context: "Angebot: AI Agent Setup für Vertrieb und Support. Zielgruppe: Geschäftsführer kleiner und mittlerer Unternehmen.",
  input_data: "{\n  \"campaign_type\": \"follow-up nach Demo\",\n  \"offer\": \"AI Agent Implementierung\",\n  \"audience_pain\": \"zu viel manuelle Kommunikation und unqualifizierte Leads\",\n  \"desired_action\": \"Termin best\u00e4tigen\",\n  \"tone\": \"professionell direkt\",\n  \"language\": \"de\"\n}",
  output_schema: "3 Subject lines; Preview text; Email body; CTA; PS line",
  extra_rules: "Keine Spam-Sprache. Nutzen klar machen.",
};

export async function executeEmailCopywritingAgent(input: EmailCopywritingAgentInput = {}) {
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
  const result = await run(emailCopywritingAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeEmailCopywritingAgent().then(console.log).catch(console.error);
}
