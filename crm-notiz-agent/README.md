# CRM Note Agent

Verdichtet Gespräche oder Nachrichten in saubere CRM-Notizen.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "account": "Rosenberg IT",
  "call_notes": "Prospekt interessiert an AI FAQ Chat und Lead Routing. Budget wahrscheinlich Q2 verfügbar. Geschäftsführer will erst interne Zustimmung vom Sales Team. Nächster Kontakt in 2 Wochen sinnvoll.",
  "sales_rep": "Markus"
}
```

## Dateien
- n8n: `n8n/crm-notiz-agent.n8n.json`
- Flowise: `flowise/crm-notiz-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
