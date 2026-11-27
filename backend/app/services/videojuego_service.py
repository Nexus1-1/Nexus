from fastapi import HTTPException
from app.core.database import get_conn
from app.schemas.videojuegos import VideojuegoCreate, VideojuegoPatch


def _formatear(row) -> dict:
    return {
        "id": row[0],
        "titulo": row[1],
        "plataforma": row[2],
        "horas": row[3],
        "puntuacion": row[4],
        "imagen_url": row[5],
        "precio": float(row[6]) if row[6] is not None else 0.0,
    }


def listar_juegos() -> list[dict]:
    try:
        with get_conn() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT id, titulo, plataforma, horas, puntuacion, imagen_url, precio
                    FROM videojuegos
                    ORDER BY id ASC
                    """
                )
                rows = cur.fetchall()
        return [_formatear(r) for r in rows]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al obtener videojuegos: {e}")


def obtener_juego(juego_id: int) -> dict:
    try:
        with get_conn() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT id, titulo, plataforma, horas, puntuacion, imagen_url, precio
                    FROM videojuegos
                    WHERE id = %s
                    """,
                    (juego_id,),
                )
                row = cur.fetchone()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al consultar el videojuego: {e}")

    if not row:
        raise HTTPException(status_code=404, detail="Videojuego no encontrado")
    return _formatear(row)


def crear_juego(datos: VideojuegoCreate) -> dict:
    try:
        with get_conn() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO videojuegos (titulo, plataforma, horas, puntuacion, imagen_url, precio)
                    VALUES (%s, %s, %s, %s, %s, %s)
                    RETURNING id, titulo, plataforma, horas, puntuacion, imagen_url, precio
                    """,
                    (
                        datos.titulo,
                        datos.plataforma,
                        datos.horas,
                        datos.puntuacion,
                        datos.imagen_url,
                        datos.precio,
                    ),
                )
                row = cur.fetchone()
            conn.commit()
        return _formatear(row)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al crear el videojuego: {e}")


def actualizar_juego_put(juego_id: int, datos: VideojuegoCreate) -> dict:
    try:
        with get_conn() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    UPDATE videojuegos
                    SET titulo = %s,
                        plataforma = %s,
                        horas = %s,
                        puntuacion = %s,
                        imagen_url = %s,
                        precio = %s
                    WHERE id = %s
                    RETURNING id, titulo, plataforma, horas, puntuacion, imagen_url, precio
                    """,
                    (
                        datos.titulo,
                        datos.plataforma,
                        datos.horas,
                        datos.puntuacion,
                        datos.imagen_url,
                        datos.precio,
                        juego_id,
                    ),
                )
                row = cur.fetchone()
            conn.commit()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al actualizar (PUT): {e}")

    if not row:
        raise HTTPException(status_code=404, detail="Videojuego no encontrado")
    return _formatear(row)


def editar_juego_patch(juego_id: int, cambios: VideojuegoPatch) -> dict:
    datos = cambios.model_dump(exclude_unset=True)
    if not datos:
        raise HTTPException(status_code=400, detail="No se enviaron campos para editar")

    permitidos = {"titulo", "plataforma", "horas", "puntuacion", "imagen_url", "precio"}
    sets = []
    vals = []
    for k, v in datos.items():
        if k in permitidos:
            sets.append(f"{k} = %s")
            vals.append(v)

    if not sets:
        raise HTTPException(status_code=400, detail="Ningún campo válido para editar")

    vals.append(juego_id)
    try:
        with get_conn() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    f"""
                    UPDATE videojuegos
                    SET {", ".join(sets)}
                    WHERE id = %s
                    RETURNING id, titulo, plataforma, horas, puntuacion, imagen_url, precio
                    """,
                    tuple(vals),
                )
                row = cur.fetchone()
            conn.commit()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al editar (PATCH): {e}")

    if not row:
        raise HTTPException(status_code=404, detail="Videojuego no encontrado")
    return _formatear(row)


def borrar_juego(juego_id: int) -> dict:
    try:
        with get_conn() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    DELETE FROM videojuegos
                    WHERE id = %s
                    RETURNING id
                    """,
                    (juego_id,),
                )
                borrado = cur.fetchone()
            conn.commit()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al borrar el videojuego: {e}")

    if not borrado:
        raise HTTPException(status_code=404, detail="Videojuego no encontrado")
    return {"mensaje": "Videojuego eliminado", "id": borrado[0]}