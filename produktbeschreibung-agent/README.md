# Product Description Agent

Schreibt konversionsstarke Produktbeschreibungen mit Nutzenfokus und klaren USPs.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "product_name": "AI Lead Qualification Template Pack",
  "target_audience": "Agenturen und KMU",
  "core_benefits": [
    "spart Zeit",
    "verkürzt Reaktionszeit",
    "fertige Vorlagen"
  ],
  "features": [
    "n8n JSON",
    "Flowise JSON",
    "OpenAI Builder Blueprint"
  ],
  "tone": "premium direkt",
  "language": "de"
}
```

## Dateien
- n8n: `n8n/produktbeschreibung-agent.n8n.json`
- Flowise: `flowise/produktbeschreibung-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
