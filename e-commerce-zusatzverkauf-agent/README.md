# E-Commerce Upsell Agent

Erstellt personalisierte Upsell- und Cross-Sell-Empfehlungen auf Basis von Produkt- und Kundensignalen.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "cart_items": [
    "Laptop Sleeve",
    "Wireless Mouse"
  ],
  "customer_segment": "Returning customer",
  "price_sensitivity": "medium",
  "available_upsells": [
    "USB-C Hub",
    "Mechanical Keyboard",
    "Desk Mat"
  ],
  "store_goal": "AOV erhöhen ohne Conversion zu schaden"
}
```

## Dateien
- n8n: `n8n/e-commerce-zusatzverkauf-agent.n8n.json`
- Flowise: `flowise/e-commerce-zusatzverkauf-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
