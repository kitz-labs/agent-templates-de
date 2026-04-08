# Invoice Follow-up Agent

Formuliert höfliche, aber klare Zahlungs-Erinnerungen nach Fälligkeit.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "invoice_number": "INV-2026-041",
  "client": "Schwarz Retail Systems",
  "invoice_amount": "4.850 EUR",
  "due_date": "2026-03-10",
  "days_overdue": 17,
  "previous_reminders": 1,
  "contact_person": "Julia Schwarz"
}
```

## Dateien
- n8n: `n8n/rechnungsnachverfolgung-agent.n8n.json`
- Flowise: `flowise/rechnungsnachverfolgung-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
