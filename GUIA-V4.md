# LUMA V4 — base 1.1.0 (no validada en Windows)

Se conserva la interfaz y el código existente. Cambios: carga diferida de biblioteca, lector y cuadernos; medición FPS solo si el contador está visible; validación, escritura temporal y copia previa del workspace; respeto de bibliotecas vacías; aviso de guardado fallido; actualizador inicial para Windows instalado; destino portable separado; flujo GitHub Actions por etiquetas.

## Compilar
1. Descomprimir el ZIP. En Windows instalar Node.js 22 y abrir desktop/build-windows.bat. El script actualiza package-lock.json con npm install y ejecuta typecheck y compilación. Los EXE quedan en desktop/release si termina correctamente. La compilación local sin configuración publish no habilita el canal de actualización.
2. Alternativa recomendada: subir el contenido (incluida .github) al repositorio público GitHub de Luma, revisar Actions > Build PC (Windows) > Run workflow. Descargar el artefacto luna-pc-windows-exe. No subir archivos .env ni credenciales. El flujo configura automáticamente el origen de actualizaciones como ese repositorio.
3. Para publicar la primera versión con actualizador, crear etiqueta v1.1.0 y subirla. Verificar Release público, instalador, latest.yml y blockmap. Instalar manualmente ese primer Setup. Después aumentar version en desktop/package.json y regenerar lock con npm install; crear etiqueta coincidente (ej. v1.1.1). Probar actualización desde una máquina de prueba antes de distribuir. No publicar si faltan metadatos o no pasan las pruebas. Si el repo es privado, configurar un repo público separado de releases y credenciales de CI; el flujo incluido no implementa esa variante.

## Limitaciones
No se pudo acceder a npm en el entorno de edición; package-lock.json debe regenerarse, no se ejecutó typecheck ni build completo. No se entregan EXE ni firma digital. El actualizador no está probado en Windows; las descargas diferenciales dependen de los metadatos y caché. El portable se actualiza manualmente y usa carpeta data junto al EXE. No se ha comprobado la migración ni el comportamiento ante cierre abrupto de los editores. El backup cubre el JSON de workspace, no todos los recursos de IndexedDB o Drive.

## Próximas fases aprobadas
- Móvil: visor sin edición, conservar inicio de sesión y lectura desde Drive; proteger operaciones de escritura sin bloquear caché local. No clasificar como móvil solo por ancho de ventana. Validar PDF, cuadernos, anotaciones y modo offline.
- PC: mantener temas y navegación. Añadir cursos/ciclos, calendario/tareas/evaluaciones, tarjetas con repaso espaciado y mapas mentales como módulos diferidos. Mejorar PDF y cuadernos con referencias cruzadas. IA con fuentes y consentimiento antes de enviar documentos a proveedor. Sincronización Drive con conflictos recuperables y cola persistente. No implementados todavía.
- Objetivo de pruebas: Windows 10/11 x64, equipo de 4 GB RAM, documentos grandes, trabajo offline, actualización, importación/exportación, y regresión de todas las funciones existentes. Medir antes de prometer consumo o tiempos.
