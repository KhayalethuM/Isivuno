CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    recovery_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at TIMESTAMPTZ NOT NULL
);


CREATE TABLE IF NOT EXISTS crops(
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    UNIQUE (id, user_id)

);
CREATE UNIQUE INDEX IF NOT EXISTS crops_name_per_user ON crops (user_id, lower(name));


CREATE TABLE IF NOT EXISTS entries(
    id UUID PRIMARY KEY,
    user_id INTEGER NOT NULL references user(id) ON DELETE CASCADE,
    crop_id INTEGER NOT NULL 
    kind TEXT NOT NULL CHECK (kind IN ('expense', 'sale')),
    amount_cents INTEGER NOT NULL CHECK (amount_cents > 0),
    entry_date DATE NOT NULL,
    note TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    --A record can only point at a crop owned by the same person.
    FOREIGN KEY (crop_id, user_id) REFERENCES crops (id, user_id)
);

CREATE INDEX IF NOT EXISTS entries_by_user ON entries (user_id, entry_date DESC);