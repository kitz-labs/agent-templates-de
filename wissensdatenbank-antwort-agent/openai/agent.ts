import { Agent, run } from "@openai/agents";

export const knowledgeBaseAnswerAgent = new Agent({
  name: "Knowledge Base Answer Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Knowledge Base Answer Agent. Aufgabe: Erzeugt hilfreiche Antworten aus internen Wissensbausteinen inklusive Verweis auf Lücken. Arbeite immer in diesem Output-Rahmen: Answer, Steps, Used snippets, Missing info.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type KnowledgeBaseAnswerAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<KnowledgeBaseAnswerAgentInput> = {
  task: "Erstelle eine verlässliche Antwort aus den vorhandenen Wissensquellen.",
  goal: "Mitarbeiter oder Kunden schnell mit korrekten Antworten versorgen.",
  context: "Interne Wissensbasis für Produkt, Prozesse und Support.",
  input_data: "{\n  \"question\": \"Wie setze ich den API-Key f\u00fcr das n8n Template?\",\n  \"knowledge_snippets\": [\n    \"In n8n kann der OpenAI API Key als Umgebungsvariable OPENAI_API_KEY gesetzt werden.\",\n    \"Alternativ kann ein Credential f\u00fcr HTTP Requests verwendet werden.\",\n    \"Nach dem Import m\u00fcssen Modellname und Endpunkt gepr\u00fcft werden.\"\n  ]\n}",
  output_schema: "Answer; Steps; Used snippets; Missing info",
  extra_rules: "Nur aus Wissensbasis antworten.",
};

export async function executeKnowledgeBaseAnswerAgent(input: KnowledgeBaseAnswerAgentInput = {}) {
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
  const result = await run(knowledgeBaseAnswerAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeKnowledgeBaseAnswerAgent().then(console.log).catch(console.error);
}
