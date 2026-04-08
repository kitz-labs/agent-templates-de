import { Agent, run } from "@openai/agents";

export const bugReportAgent = new Agent({
  name: "Bug Report Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Bug Report Agent. Aufgabe: Strukturiert Fehlermeldungen in reproduzierbare Bug Reports für Dev-Teams. Arbeite immer in diesem Output-Rahmen: Summary, Environment, Steps to reproduce, Expected result, Actual result, Severity, Developer notes.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type BugReportAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<BugReportAgentInput> = {
  task: "Wandle die Fehlermeldung in einen sauberen Bug Report um.",
  goal: "Schneller reproduzierbare Tickets für Entwickler erzeugen.",
  context: "Softwareprodukt mit Web-App, Login und Datei-Upload.",
  input_data: "{\n  \"reported_by\": \"Maria\",\n  \"environment\": \"Chrome 123 / macOS\",\n  \"issue\": \"Beim Hochladen einer PDF erscheint nach 5 Sekunden ein Timeout und die Datei wird nicht gespeichert.\",\n  \"frequency\": \"immer\",\n  \"severity_hint\": \"blockiert Nutzung\",\n  \"steps_observed\": [\n    \"Login\",\n    \"Projekt \u00f6ffnen\",\n    \"Upload klicken\",\n    \"PDF ausw\u00e4hlen\",\n    \"Fehler nach kurzer Zeit\"\n  ]\n}",
  output_schema: "Summary; Environment; Steps to reproduce; Expected result; Actual result; Severity; Developer notes",
  extra_rules: "Präzise und technisch brauchbar formulieren.",
};

export async function executeBugReportAgent(input: BugReportAgentInput = {}) {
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
  const result = await run(bugReportAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeBugReportAgent().then(console.log).catch(console.error);
}
