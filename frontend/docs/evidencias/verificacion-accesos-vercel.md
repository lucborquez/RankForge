# Verificación de accesos en producción

Tras actualizar las contraseñas de demostración de Organizador y Jugador, se probó el formulario público de [RankForge](https://rank-forge-three.vercel.app/login.html) desde una sesión nueva de navegador para cada rol. La versión probada fue `01514d2`.

| Rol | Inicio de sesión | Consulta de cuentas de usuario |
| --- | --- | --- |
| Administrador | Accedió al inicio | Permitida (HTTP 200) |
| Organizador | Accedió al inicio | Denegada (HTTP 403) |
| Jugador | Accedió al inicio | Denegada (HTTP 403) |

En Administración se comprobó que las tablas mostraban el juego Rocket League y el torneo Copa RankForge (demo). Esta comprobación cubre autenticación, permisos de consulta de cuentas y lectura del catálogo.
