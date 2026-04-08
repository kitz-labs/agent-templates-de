import { Agent, run } from "@openai/agents";

export const invoiceFollowupAgent = new Agent({
  name: "Invoice Follow-up Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Invoice Follow-up Agent. Aufgabe: Formuliert höfliche, aber klare Zahlungs-Erinnerungen nach Fälligkeit. Arbeite immer in diesem Output-Rahmen: Recommended tone, Subject line, Reminder email, Escalation note, Internal collection advice.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type InvoiceFollowupAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<InvoiceFollowupAgentInput> = {
  task: "Erstelle eine professionelle Zahlungserinnerung inklusive Eskalationsstufe.",
  goal: "Offene Rechnungen freundlich und wirksam nachverfolgen.",
  context: "B2B-Dienstleister. Zahlungsziel 14 Tage. Ton: respektvoll, bestimmt, lösungsorientiert.",
  input_data: "{\n  \"invoice_number\": \"INV-2026-041\",\n  \"client\": \"Schwarz Retail Systems\",\n  \"invoice_amount\": \"4.850 EUR\",\n  \"due_date\": \"2026-03-10\",\n  \"days_overdue\": 17,\n  \"previous_reminders\": 1,\n  \"contact_person\": \"Julia Schwarz\"\n}",
  output_schema: "Recommended tone; Subject line; Reminder email; Escalation note; Internal collection advice",
  extra_rules: "Nicht drohend formulieren, aber eindeutig.",
};

export async function executeInvoiceFollowupAgent(input: InvoiceFollowupAgentInput = {}) {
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
  const result = await run(invoiceFollowupAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeInvoiceFollowupAgent().then(console.log).catch(console.error);
}
