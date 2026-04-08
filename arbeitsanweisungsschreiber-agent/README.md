# SOP Writer Agent

Erstellt Standard Operating Procedures mit klaren Schritten, Rollen und Qualitätschecks.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "process_name": "Neuen Kunden in Slack und CRM anlegen",
  "current_process_notes": [
    "Vertrag unterschrieben",
    "Kunde in CRM anlegen",
    "Slack Channel erstellen",
    "Kickoff Termin senden"
  ],
  "intended_audience": "Operations Team"
}
```

## Dateien
- n8n: `n8n/arbeitsanweisungsschreiber-agent.n8n.json`
- Flowise: `flowise/arbeitsanweisungsschreiber-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
