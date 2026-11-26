from contextlib import contextmanager
from app.core.config import settings

try:
    import psycopg
    from psycopg.rows import dict_row

    @contextmanager
    def get_db():
        with psycopg.connect(settings.DATABASE_URL, row_factory=dict_row) as conn:
            yield conn

except ImportError:
    import psycopg2
    from psycopg2.extras import RealDictCursor

    @contextmanager
    def get_db():
        conn = psycopg2.connect(settings.DATABASE_URL, cursor_factory=RealDictCursor)
        try:
            yield conn
            conn.commit()
        except Exception:
            conn.rollback()
            raise
        finally:
            conn.close()