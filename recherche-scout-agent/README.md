# Research Scout Agent

Strukturiert Recherche-Ergebnisse zu Markt, Thema oder Unternehmen in übersichtliche Insights.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "topic": "AI Agents für E-Commerce Support",
  "findings": [
    "Viele Shops kämpfen mit hohem Ticketvolumen.",
    "Schnelle Antworten steigern Conversion und Zufriedenheit.",
    "Häufige Fragen drehen sich um Versand, Rückgabe und Verfügbarkeit."
  ],
  "decision_need": "Lohnt sich ein Branchenangebot für E-Commerce?"
}
```

## Dateien
- n8n: `n8n/recherche-scout-agent.n8n.json`
- Flowise: `flowise/recherche-scout-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
