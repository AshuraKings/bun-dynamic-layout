CREATE TABLE IF NOT EXISTS base_table(
    id UUID PRIMARY KEY USING HASH DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by UUID,
    updated_at TIMESTAMPTZ,
    updated_by UUID,
    deleted_at TIMESTAMPTZ,
    deleted_by UUID
);
CREATE TABLE IF NOT EXISTS roles(
    LIKE base_table INCLUDING ALL,
    role_name varchar(255) not null
);
INSERT INTO roles(role_name)
SELECT 'admin' role_name
WHERE 'admin' NOT IN (
        SELECT role_name
        FROM roles
    );
INSERT INTO roles(role_name)
SELECT 'common' role_name
WHERE 'common' NOT IN (
        SELECT role_name
        FROM roles
    );
CREATE TABLE IF NOT EXISTS users(
    LIKE base_table INCLUDING ALL,
    username varchar(255) not null,
    pass varchar(1000) not null,
    full_name varchar(255) not null
);
CREATE TABLE IF NOT EXISTS user_role(
    LIKE base_table INCLUDING ALL,
    user_id UUID NOT NULL REFERENCES users(id) ON UPDATE CASCADE ON DELETE CASCADE,
    role_id UUID NOT NULL REFERENCES roles(id) ON UPDATE CASCADE ON DELETE CASCADE
);