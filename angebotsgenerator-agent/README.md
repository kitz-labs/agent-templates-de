# Proposal Generator Agent

Erstellt Angebotsentwürfe mit Scope, Deliverables, Zeitplan und Preislogik.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "client": "Meyer Dental Group",
  "project": "AI Terminassistent + FAQ Chatbot",
  "deliverables": [
    "Discovery Workshop",
    "Workflow Design",
    "n8n Setup",
    "Testing",
    "Go-live Support"
  ],
  "timeline": "4 Wochen",
  "pricing_model": "Festpreis + optionaler Retainer",
  "budget": "12000 EUR"
}
```

## Dateien
- n8n: `n8n/angebotsgenerator-agent.n8n.json`
- Flowise: `flowise/angebotsgenerator-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
