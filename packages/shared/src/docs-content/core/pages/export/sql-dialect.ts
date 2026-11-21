import { TranslationConfig } from "../../../../content-model"

/** Qué columna emite cada dialecto para un tipo de valor generado. */
export interface SqlTypeRow {
  value: string
  column: string
}

/**
 * Lo único que separa a los tres dialectos.
 *
 * Comparten generador, opciones y transformaciones; cambian el nombre con el
 * que se piden, los tipos de columna que emiten y un puñado de salvedades
 * propias del motor.
 */
export interface SqlDialect {
  /** Lo que se escribe en `format`. */
  format: string
  /** Cómo se llama el motor cuando se le nombra en prosa. */
  label: string
  types: SqlTypeRow[]
  notes: TranslationConfig[]
}

export const POSTGRES_DIALECT: SqlDialect = {
  format: "postgresql",
  label: "PostgreSQL",
  types: [
    { value: "string", column: "VARCHAR" },
    { value: "number", column: "INTEGER / FLOAT" },
    { value: "bigint", column: "BIGINT" },
    { value: "boolean", column: "BOOLEAN" },
    { value: "Date", column: "TIMESTAMP" },
  ],
  notes: [
    {
      es: "Cuando generateIds crea la llave primaria de una tabla, la columna se declara como SERIAL PRIMARY KEY.",
      en: "When generateIds creates a table primary key, the column is declared as SERIAL PRIMARY KEY.",
    },
    {
      es: "Las comillas simples de los textos se escapan duplicándolas, que es el escape estándar de SQL.",
      en: "Single quotes inside strings are escaped by doubling them, the standard SQL escape.",
    },
  ],
}

export const MYSQL_DIALECT: SqlDialect = {
  format: "mysql",
  label: "MySQL",
  types: [
    { value: "string", column: "VARCHAR(255) / TEXT" },
    { value: "number", column: "INT / DOUBLE" },
    { value: "bigint", column: "BIGINT" },
    { value: "boolean", column: "BOOLEAN" },
    { value: "Date", column: "DATETIME(3)" },
  ],
  notes: [
    {
      es: "Cuando generateIds crea la llave primaria de una tabla, la columna se declara como INT AUTO_INCREMENT PRIMARY KEY.",
      en: "When generateIds creates a table primary key, the column is declared as INT AUTO_INCREMENT PRIMARY KEY.",
    },
    {
      es: "Las claves foráneas se declaran como restricciones de tabla y no en la propia columna, porque InnoDB ignora las cláusulas REFERENCES escritas en línea.",
      en: "Foreign keys are declared as table-level constraints instead of inline, because InnoDB ignores inline REFERENCES clauses.",
    },
    {
      es: "Los identificadores que coinciden con palabras reservadas de MySQL se escriben entre acentos graves.",
      en: "Identifiers that collide with MySQL reserved words are quoted with backticks.",
    },
    {
      es: "Una columna DOUBLE no puede guardar Infinity ni NaN: los infinitos se recortan al mayor valor que admite el tipo y NaN se exporta como NULL. Si tus datos pueden contener NaN, añade esa columna al parámetro nulls.",
      en: "A DOUBLE column cannot hold Infinity or NaN: infinities are clamped to the largest value the type accepts and NaN is exported as NULL. If your data can contain NaN, add that column to the nulls parameter.",
    },
    {
      es: "Las barras invertidas de los textos se escapan, porque MySQL las trata como carácter de escape.",
      en: "Backslashes inside strings are escaped, since MySQL treats them as an escape character.",
    },
  ],
}

export const SQLITE_DIALECT: SqlDialect = {
  format: "sqlite",
  label: "SQLite",
  types: [
    { value: "string", column: "TEXT" },
    { value: "number", column: "INTEGER / REAL" },
    { value: "bigint", column: "INTEGER" },
    { value: "boolean", column: "BOOLEAN" },
    { value: "Date", column: "TEXT (ISO)" },
  ],
  notes: [
    {
      es: "Cuando generateIds crea la llave primaria de una tabla, la columna se declara como INTEGER PRIMARY KEY.",
      en: "When generateIds creates a table primary key, the column is declared as INTEGER PRIMARY KEY.",
    },
    {
      es: "El script generado empieza activando PRAGMA foreign_keys = ON, porque SQLite no comprueba las claves foráneas si no se le pide.",
      en: "The generated script starts by enabling PRAGMA foreign_keys = ON, since SQLite does not enforce foreign keys unless asked to.",
    },
    {
      es: "Las fechas se guardan como texto en formato ISO, que es lo más cercano a una fecha que tiene SQLite.",
      en: "Dates are stored as ISO-formatted text, the closest thing to a date type SQLite has.",
    },
  ],
}
