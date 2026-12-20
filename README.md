# Onda Verde Mendoza · Codex

Versión independiente de lautarocroce/onda-verde. Para abrirla en Safari, usá el index.html de este repositorio servido por GitHack mediante HTTPS. Para desarrollo local, ejecutá python -m http.server y abrí http://localhost:8000/app.html en la misma computadora.

1. En Cruces, tocá Traer mediciones de Claude. Si Safari separa los datos, usá Copiar mis datos en la original y pegá el JSON en Codex. Solo se agregan mediciones nuevas. No se sincronizan cambios posteriores.
2. Si usás TomTom, configurá la misma clave en Ajustes. Igualá también la espera promedio.
3. Calculá una ruta. La tabla usa una sola consulta de rutas y simula ambas estrategias con la misma salida. Claude reproduce el cálculo original dentro de esta app. Codex usa la espera promedio cuando no hay medición del sentido, tipo de día y franja de ±90 minutos. Cada estrategia acumula sus propias esperas. La tarjeta seleccionada determina la navegación.
4. Para evaluar precisión, compará ambas estimaciones con el tiempo real al llegar. La tabla por sí sola no determina cuál es más precisa.

Las claves locales son independientes. El dominio de GitHack es compartido y no ofrece aislamiento de seguridad por repositorio. La hora usa la zona del dispositivo como en el original. Las predicciones son orientativas. Respetá los semáforos y límites señalizados.

Pruebas con Node.js mediante node test.cjs. Para verificar también 500 escenarios contra la otra versión, ejecutá node test.cjs seguido de la ruta al app.html original.
