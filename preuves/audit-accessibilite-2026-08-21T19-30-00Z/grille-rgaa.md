# Grille RGAA (extrait) — site-eric

Grille pré-remplie à partir des résultats **réels** des tests automatisés
(`e2e/public-pages.spec.ts` + `e2e/accessibility-rgaa.spec.ts`, axe-core
wcag2a/wcag2aa, Playwright). Les critères nécessitant un contrôle humain
(lecteur d'écran, pertinence sémantique fine) sont marqués **à compléter
manuellement** — non vérifiables par un outil automatisé seul.

| Thématique RGAA | Critère (résumé) | Résultat automatisé | Preuve |
|---|---|---|---|
| 1. Images | Chaque image a une alternative (`alt`) | ✅ Conforme sur toutes les pages publiques | `e2e/accessibility-rgaa.spec.ts` (Criteres structurels RGAA) |
| 3. Couleurs | Contraste texte/fond suffisant (AA) | ✅ Conforme (axe `color-contrast`, 0 violation) | `e2e/public-pages.spec.ts` |
| 6. Liens | Lien d'évitement ("Aller au contenu") présent et fonctionnel | ✅ Conforme sur toutes les pages | `e2e/accessibility-rgaa.spec.ts` |
| 8. Structure | Langue de la page déclarée (`lang="fr"`) | ✅ Conforme sur toutes les pages | `e2e/accessibility-rgaa.spec.ts` |
| 8. Structure | Titre de page (`<title>`) unique et présent | ✅ Conforme, pas de doublon détecté | `e2e/accessibility-rgaa.spec.ts` |
| 7. Scripts | Interfaces admin (`/admin`, `/admin/contenu`) sans violation serious/critical | ✅ Conforme | `e2e/accessibility-rgaa.spec.ts` |
| 10. Présentation | Pas de défilement horizontal à 200% (1280×1024) | ✅ Conforme sur toutes les pages publiques | `e2e/accessibility-rgaa.spec.ts` |
| 12. Navigation | Navigation clavier (Tab) : ordre logique, focus visible, lien d'évitement en premier | ✅ Conforme sur la page d'accueil (vérifié automatiquement) | `e2e/accessibility-rgaa.spec.ts` |
| 11. Formulaires | Chaque champ associé à une étiquette | ✅ Conforme (axe `label`, 0 violation) | `e2e/public-pages.spec.ts` |
| 4. Multimédia | Alternatives aux contenus non textuels complexes | **À compléter manuellement** | — (aucun contenu audio/vidéo sur le site actuel) |
| 9. Structure sémantique fine (hiérarchie des titres pertinente au sens) | Cohérence logique du contenu, pas seulement présence des balises | **À compléter manuellement** (lecture humaine) | — |
| 12. Navigation au lecteur d'écran (NVDA/JAWS/VoiceOver) | Restitution vocale correcte, pas seulement structure DOM | **À compléter manuellement** — nécessite un test NVDA réel, hors du périmètre automatisable (voir `INSTRUCTIONS_A_EXECUTER.md`, section 5) | — |
| 13. Consultation (zoom texte navigateur, pas seulement viewport) | Zoom texte natif du navigateur jusqu'à 200% sans perte de contenu | Vérifié par équivalence de reflow (réduction de viewport), pas par un vrai zoom navigateur — **à revérifier manuellement pour confirmation finale** | `e2e/accessibility-rgaa.spec.ts` (méthode documentée en commentaire) |

## Limites de cette grille

- Cette grille ne couvre pas les 106 critères RGAA dans le détail : elle
  synthétise les points vérifiés par l'audit automatisé mis en place dans ce
  projet, pas un audit RGAA complet et certifié.
- Un outil automatisé (axe-core) détecte une fraction des critères RGAA
  (structure, contraste, attributs) : les critères de pertinence sémantique et
  d'expérience réelle au lecteur d'écran restent à valider par un humain.
