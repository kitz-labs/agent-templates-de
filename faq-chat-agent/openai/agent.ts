import { Agent, run } from "@openai/agents";

export const faqChatAgent = new Agent({
  name: "FAQ Chat Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: FAQ Chat Agent. Aufgabe: Beantwortet häufige Kundenfragen auf Basis vorgegebener Wissensbausteine. Arbeite immer in diesem Output-Rahmen: Final answer, Used knowledge, Unknown / needs human follow-up, Suggested CTA.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type FaqChatAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<FaqChatAgentInput> = {
  task: "Erstelle eine präzise FAQ-Antwort aus der Wissensbasis und markiere Unsicherheiten.",
  goal: "Schnelle, konsistente Antworten für Kundenservice und Website-Chat.",
  context: "Wissensbasis: Preise auf Anfrage, kostenlose Erstberatung 30 Minuten, Implementierungszeit meist 7-21 Tage, Support per E-Mail und Slack ab Pro Paket.",
  input_data: "{\n  \"customer_question\": \"Wie schnell k\u00f6nnt ihr einen AI Agent f\u00fcr unseren Support live bringen und gibt es Slack Support?\",\n  \"language\": \"de\",\n  \"knowledge_snippets\": [\n    \"Erstberatung kostenlos 30 Minuten.\",\n    \"Implementierung Standardprojekte 7-21 Tage.\",\n    \"Slack Support ab Pro Paket verf\u00fcgbar.\",\n    \"Preise h\u00e4ngen vom Scope ab und werden individuell kalkuliert.\"\n  ]\n}",
  output_schema: "Final answer; Used knowledge; Unknown / needs human follow-up; Suggested CTA",
  extra_rules: "Nur auf Basis der Snippets antworten. Nicht raten.",
};

export async function executeFaqChatAgent(input: FaqChatAgentInput = {}) {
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
  const result = await run(faqChatAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeFaqChatAgent().then(console.log).catch(console.error);
}
