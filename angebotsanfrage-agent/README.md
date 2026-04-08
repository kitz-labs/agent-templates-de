# Quote Request Agent

Wandelt Kundenanfragen in strukturierte Angebotsanfragen für interne Teams um.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "client": "Delta Services",
  "request": "Wir möchten einen AI Agent für Support und Terminvereinbarung. Bitte schickt uns ein Angebot.",
  "known_details": [
    "ca. 500 Supportanfragen pro Monat",
    "CRM vorhanden",
    "Teams in DE und AT"
  ],
  "unknowns": [
    "genaue Systeme",
    "Projektbudget",
    "Go-live Termin"
  ]
}
```

## Dateien
- n8n: `n8n/angebotsanfrage-agent.n8n.json`
- Flowise: `flowise/angebotsanfrage-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
