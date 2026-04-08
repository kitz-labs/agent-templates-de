import { Agent, run } from "@openai/agents";

export const objectionHandlerAgent = new Agent({
  name: "Objection Handler Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Objection Handler Agent. Aufgabe: Formuliert wirksame Antworten auf typische Vertriebs-Einwände. Arbeite immer in diesem Output-Rahmen: Recommended response, Underlying concern, Follow-up question, Soft CTA.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type ObjectionHandlerAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<ObjectionHandlerAgentInput> = {
  task: "Beantworte den Einwand überzeugend und ohne Druck.",
  goal: "Einwände entschärfen und das Gespräch voranbringen.",
  context: "B2B Verkauf von AI- und Automationslösungen.",
  input_data: "{\n  \"objection\": \"Das klingt spannend, aber aktuell haben wir kein Budget daf\u00fcr.\",\n  \"offer\": \"AI Support & Lead Automation System\",\n  \"sales_stage\": \"nach Demo\",\n  \"desired_outcome\": \"n\u00e4chsten Schritt offen halten\"\n}",
  output_schema: "Recommended response; Underlying concern; Follow-up question; Soft CTA",
  extra_rules: "Nicht pushy. Echten Mehrwert argumentieren.",
};

export async function executeObjectionHandlerAgent(input: ObjectionHandlerAgentInput = {}) {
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
  const result = await run(objectionHandlerAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeObjectionHandlerAgent().then(console.log).catch(console.error);
}
