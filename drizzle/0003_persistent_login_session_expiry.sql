-- Login persistente (11/12/2026): a sessão do cliente dura 30 dias e se
-- renova a cada uso. Linhas antigas (expires_at NULL) recebem a primeira
-- validade de 30 dias na próxima validação, sem corte. O servidor aplica
-- estes ALTERs sozinho na subida (server/src/db.ts, ensureTables); este
-- arquivo é a referência legível da mudança.
ALTER TABLE sessions ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ;
ALTER TABLE sessions ADD COLUMN IF NOT EXISTS last_seen_at TIMESTAMPTZ;
