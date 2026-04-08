# Contract Summary Agent

Fasst Verträge in verständliche Kernaussagen, Pflichten und Risiken zusammen.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "contract_type": "Dienstleistungsvertrag",
  "parties": [
    "AI Kitz Art & Labs",
    "Musterkunde GmbH"
  ],
  "excerpt": "Laufzeit 12 Monate. Kündigungsfrist 30 Tage zum Laufzeitende. Zahlungsziel 14 Tage. SLA Reaktionszeit 8 Business-Stunden. Haftung begrenzt auf die letzten 3 Monatszahlungen.",
  "concern": "Risiken und operative Pflichten verstehen"
}
```

## Dateien
- n8n: `n8n/vertragszusammenfassung-agent.n8n.json`
- Flowise: `flowise/vertragszusammenfassung-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
