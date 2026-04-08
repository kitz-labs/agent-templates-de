# Competitor Analysis Agent

Vergleicht Wettbewerber nach Positionierung, Angebot, Messaging und Chancen für Differenzierung.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "competitors": [
    {
      "name": "Agentur A",
      "positioning": "AI Automation für Mittelstand",
      "pricing": "ab 8.000 EUR",
      "strengths": [
        "starke Cases",
        "klarer Prozess"
      ],
      "weaknesses": [
        "wenig technische Tiefe kommuniziert"
      ]
    },
    {
      "name": "Agentur B",
      "positioning": "Chatbots für E-Commerce",
      "pricing": "unklar",
      "strengths": [
        "starke Social Präsenz"
      ],
      "weaknesses": [
        "sehr allgemein"
      ]
    }
  ],
  "our_offer": "maßgeschneiderte AI Agent Systeme mit n8n, Flowise und OpenAI"
}
```

## Dateien
- n8n: `n8n/wettbewerbsanalyse-agent.n8n.json`
- Flowise: `flowise/wettbewerbsanalyse-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
