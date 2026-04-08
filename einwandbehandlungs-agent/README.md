# Objection Handler Agent

Formuliert wirksame Antworten auf typische Vertriebs-Einwände.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "objection": "Das klingt spannend, aber aktuell haben wir kein Budget dafür.",
  "offer": "AI Support & Lead Automation System",
  "sales_stage": "nach Demo",
  "desired_outcome": "nächsten Schritt offen halten"
}
```

## Dateien
- n8n: `n8n/einwandbehandlungs-agent.n8n.json`
- Flowise: `flowise/einwandbehandlungs-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
