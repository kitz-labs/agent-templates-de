# Content Brief Agent

Erstellt SEO- und conversion-orientierte Content-Briefs für Blogartikel oder Landingpages.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "primary_keyword": "KI Agenten im Kundenservice",
  "secondary_keywords": [
    "AI Support Automation",
    "Kundenservice automatisieren",
    "n8n AI Agent"
  ],
  "search_intent": "commercial informational",
  "target_length_words": 1800,
  "target_country": "DE/AT/CH",
  "cta": "Kostenloses Strategiegespräch buchen"
}
```

## Dateien
- n8n: `n8n/content-kurzbriefing-agent.n8n.json`
- Flowise: `flowise/content-kurzbriefing-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
