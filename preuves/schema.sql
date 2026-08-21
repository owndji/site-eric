-- Schema PostgreSQL pour la persistance du contenu editorial du site.
--
-- Choix de conception : le contenu editorial (site-content.json) reste une
-- structure imbriquee coherente (voir packages/validators/src/content.ts,
-- deja valide par Zod avant toute ecriture). Plutot que d'eclater cette
-- structure en dizaines de tables (over-engineering pour une V1 mono-site),
-- il est stocke en JSONB dans site_content, rattache par cle etrangere a une
-- table sites normalisee. Cela demontre l'usage reel de contraintes
-- relationnelles (PK, FK, CHECK, index unique) sans denaturer le modele de
-- donnees applicatif existant.
--
-- Idempotent : peut etre rejoue sans erreur sur une base deja initialisee.

BEGIN;

CREATE TABLE IF NOT EXISTS sites (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL,
  brand_name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT sites_slug_not_blank CHECK (btrim(slug) <> ''),
  CONSTRAINT sites_brand_name_not_blank CHECK (btrim(brand_name) <> '')
);

-- Index unique : un slug de site ne doit exister qu'une seule fois.
CREATE UNIQUE INDEX IF NOT EXISTS sites_slug_unique_idx ON sites (slug);

CREATE TABLE IF NOT EXISTS site_content (
  id SERIAL PRIMARY KEY,
  site_id INTEGER NOT NULL,
  content JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT site_content_site_id_fkey
    FOREIGN KEY (site_id) REFERENCES sites (id) ON DELETE CASCADE,
  -- Contrainte CHECK n°1 : le contenu doit au minimum contenir les sections
  -- structurelles attendues par le schema applicatif (packages/validators).
  CONSTRAINT site_content_has_required_sections
    CHECK (content ? 'global' AND content ? 'shared' AND content ? 'contact')
);

-- Index unique : un seul enregistrement de contenu courant par site (les
-- versions precedentes restent consultables via content_audit, pas via une
-- multiplication de lignes actives dans site_content).
CREATE UNIQUE INDEX IF NOT EXISTS site_content_site_id_unique_idx ON site_content (site_id);

CREATE TABLE IF NOT EXISTS content_audit (
  id SERIAL PRIMARY KEY,
  table_name TEXT NOT NULL,
  record_id INTEGER NOT NULL,
  -- Contrainte CHECK n°2 : seules trois actions sont valides pour une ligne
  -- d'audit, coherentes avec les evenements DML qui peuvent la declencher.
  action TEXT NOT NULL CHECK (action IN ('INSERT', 'UPDATE', 'DELETE')),
  changed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  changed_data JSONB
);

-- Declencheur d'audit : toute modification de site_content (insertion, mise
-- a jour ou suppression) ecrit automatiquement une ligne dans content_audit,
-- avec la date (changed_at, defaut now()), la table, l'identifiant de
-- l'enregistrement concerne et l'action realisee.
CREATE OR REPLACE FUNCTION log_site_content_audit() RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'DELETE' THEN
    INSERT INTO content_audit (table_name, record_id, action, changed_data)
    VALUES (TG_TABLE_NAME, OLD.id, TG_OP, to_jsonb(OLD));
    RETURN OLD;
  ELSE
    INSERT INTO content_audit (table_name, record_id, action, changed_data)
    VALUES (TG_TABLE_NAME, NEW.id, TG_OP, to_jsonb(NEW));
    RETURN NEW;
  END IF;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS site_content_audit_trigger ON site_content;
CREATE TRIGGER site_content_audit_trigger
  AFTER INSERT OR UPDATE OR DELETE ON site_content
  FOR EACH ROW EXECUTE FUNCTION log_site_content_audit();

COMMIT;
