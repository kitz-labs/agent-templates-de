import { Agent, run } from "@openai/agents";

export const crmNoteAgent = new Agent({
  name: "CRM Note Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: CRM Note Agent. Aufgabe: Verdichtet Gespräche oder Nachrichten in saubere CRM-Notizen. Arbeite immer in diesem Output-Rahmen: CRM note, Key facts, Next step, Risk / blocker.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type CrmNoteAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<CrmNoteAgentInput> = {
  task: "Formuliere eine CRM-Notiz aus dem Gesprächsverlauf.",
  goal: "Klares Follow-up und saubere Account-Historie sichern.",
  context: "CRM-Nutzung im Vertrieb. Notizen sollen knapp, eindeutig und handlungsorientiert sein.",
  input_data: "{\n  \"account\": \"Rosenberg IT\",\n  \"call_notes\": \"Prospekt interessiert an AI FAQ Chat und Lead Routing. Budget wahrscheinlich Q2 verf\u00fcgbar. Gesch\u00e4ftsf\u00fchrer will erst interne Zustimmung vom Sales Team. N\u00e4chster Kontakt in 2 Wochen sinnvoll.\",\n  \"sales_rep\": \"Markus\"\n}",
  output_schema: "CRM note; Key facts; Next step; Risk / blocker",
  extra_rules: "Kurz und CRM-tauglich.",
};

export async function executeCrmNoteAgent(input: CrmNoteAgentInput = {}) {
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
  const result = await run(crmNoteAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeCrmNoteAgent().then(console.log).catch(console.error);
}
