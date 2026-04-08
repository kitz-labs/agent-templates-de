# Meeting Summary Agent

Verdichtet Meetings in Entscheidungen, To-dos, Risiken und Follow-up-Mails.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "meeting_title": "Weekly AI Delivery Sync",
  "participants": [
    "Markus",
    "Sarah",
    "Jonas"
  ],
  "transcript_excerpt": "Markus: Der Lead Agent soll am Montag live gehen. Sarah testet heute den CRM Sync. Jonas braucht noch Zugriff auf die Produktionsumgebung. Risiko ist die API Rate Limit Konfiguration. Entscheidung: Go-live nur wenn Testquote >95%.",
  "meeting_date": "2026-03-27"
}
```

## Dateien
- n8n: `n8n/besprechungszusammenfassung-agent.n8n.json`
- Flowise: `flowise/besprechungszusammenfassung-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
