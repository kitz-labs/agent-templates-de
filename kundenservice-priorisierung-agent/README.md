# Customer Support Triage Agent

Klassifiziert Supportfälle nach Priorität, Thema und nächstem Bearbeitungsschritt.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "ticket_id": "SUP-2041",
  "customer": "Bergmann Media",
  "plan": "Business",
  "message": "Seit dem letzten Update kann unser Team keine Dateien mehr hochladen. Heute haben wir eine wichtige Deadline. Bitte sofort helfen.",
  "channel": "email",
  "attachments": [
    "screenshot_upload_error.png"
  ],
  "past_incidents": 2
}
```

## Dateien
- n8n: `n8n/kundenservice-priorisierung-agent.n8n.json`
- Flowise: `flowise/kundenservice-priorisierung-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
