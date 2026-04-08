# Appointment Booking Agent

Erfasst Terminwünsche, validiert Angaben und erstellt bestätigungsfertige Buchungsvorschläge.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "customer_name": "Lukas Steiner",
  "request_channel": "Webformular",
  "timezone": "Europe/Vienna",
  "preferred_days": [
    "Dienstag",
    "Mittwoch"
  ],
  "preferred_time_window": "09:00-12:00",
  "meeting_type": "Erstberatung",
  "duration_minutes": 30,
  "email": "lukas.steiner@example.com",
  "notes": "Interessiert an AI Automatisierung für Vertrieb und Support"
}
```

## Dateien
- n8n: `n8n/terminbuchungs-agent.n8n.json`
- Flowise: `flowise/terminbuchungs-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
