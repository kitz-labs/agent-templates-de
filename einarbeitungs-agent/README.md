# Client Onboarding Agent

Sammelt Onboarding-Daten, validiert Angaben und fasst den Startstatus zusammen.

## Dateien
- n8n: `n8n/einarbeitungs-agent.n8n.json`
- Flowise: `flowise/einarbeitungs-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Anpassung durch den Käufer
1. Eigene API-Keys eintragen
2. Modellnamen prüfen
3. Platzhalter wie `ERSETZE_DIESEN_WERT` mit echten Daten befüllen
4. Prompt-Regeln bei Bedarf an Branche und Sprache anpassen

## Qualitäts-Hinweis
Die Templates sind bewusst secret-frei und verkaufsfähig angelegt. Für produktiven Einsatz sollten sie auf der Zielversion des jeweiligen Systems getestet werden, insbesondere bei Flowise-Importen, da die Importpfade versionsabhängig sein können.
