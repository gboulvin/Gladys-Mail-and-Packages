# Mail and Packages (Correo y paquetes)

Mail and Packages lee las notificaciones de envío que llegan a tu buzón y le
dice a Gladys qué paquetes están en camino, llegan hoy, esperan a ser
recogidos, se han entregado o tienen una incidencia. Entiende 36
transportistas y tiendas (Correos, Correos Express, SEUR, MRW, GLS, DHL, UPS,
FedEx, Amazon, Vinted, Poste Italiane…) en español, inglés, francés, alemán,
italiano, neerlandés y polaco. Con USPS Informed Delivery, también cuenta las
cartas anunciadas para el día.

Se inspira en la integración de Home Assistant
[Mail and Packages](https://github.com/moralmunky/Home-Assistant-Mail-And-Packages).

## Privacidad

- El buzón se lee por IMAP, **en solo lectura**: no se mueve, marca, pasa a
  leído ni borra nada.
- Solo se descargan los correos de los transportistas activados; los demás
  solo se ven por su remitente y su asunto, y nunca se guardan.
- Nada sale de tu Gladys: ningún servicio de terceros, ninguna API de
  seguimiento.
- La integración guarda un pequeño archivo (`/data/state.json`): los
  identificadores de las notificaciones ya anunciadas a tus escenas, para que
  un reinicio nunca las dispare dos veces. Ningún contenido de correo,
  ninguna contraseña.

## Configuración

1. Abre la pestaña **Configuración** de la integración.
2. Indica el **servidor IMAP**, el **puerto** y la **seguridad** de tu
   proveedor (ver la tabla de abajo), y después tu **usuario** (normalmente tu
   dirección de correo) y tu **contraseña**.
3. Elige las **carpetas** que analizar: `INBOX` por defecto. Separa varias
   carpetas con comas, p. ej. `INBOX, Compras`. Las etiquetas de Gmail también
   son carpetas.
4. Desmarca si quieres los **transportistas** que nunca usas. Las tiendas o
   transportistas locales que faltan en la lista se añaden en **Otros
   remitentes**, como direcciones (`pedidos@tienda.example`) o dominios
   (`tienda.example`).
5. Guarda y pulsa **Probar la conexión**: el mensaje bajo el botón indica
   cuántos correos del periodo se pueden leer.
   **Analizar el buzón ahora** lo lee enseguida, sin esperar al siguiente
   análisis.
6. Abre la pestaña **Descubrimiento** y añade los dispositivos que quieras.

### Ajustes por proveedor

| Proveedor          | Servidor IMAP         | Puerto | Seguridad | Contraseña                                                                    |
| ------------------ | --------------------- | ------ | --------- | ----------------------------------------------------------------------------- |
| Gmail              | `imap.gmail.com`      | 993    | TLS       | [contraseña de aplicación](https://support.google.com/accounts/answer/185833) |
| iCloud             | `imap.mail.me.com`    | 993    | TLS       | [contraseña de aplicación](https://support.apple.com/es-es/102654)            |
| Yahoo              | `imap.mail.yahoo.com` | 993    | TLS       | contraseña de aplicación (Seguridad de la cuenta)                             |
| Outlook / Hotmail  | —                     | —      | —         | Microsoft ya no acepta contraseñas por IMAP: reenvía a otro buzón             |
| Tu propio servidor | su nombre o su IP     | 993    | TLS       | activa **Aceptar un certificado autofirmado** solo para un certificado casero |

**Consejo: un buzón dedicado.** No tienes por qué dar a Gladys acceso a tu
buzón principal: crea un buzón gratuito solo para Gladys y añade, en tu
buzón principal, una regla de reenvío para los correos de tus
transportistas. La mayoría de las reglas de reenvío conservan el remitente
original («redirigir» en algunos webmails); si no, añade tu propia dirección
en **Otros remitentes**.

### Ajustes avanzados

- **Intervalo de análisis**: el buzón se lee cada 5 minutos por defecto.
- **Días de correos que leer**: un paquete se sigue mientras sus correos
  sean más recientes que esto (10 días por defecto). Archivar o borrar los
  correos de un paquete lo quita de los contadores en el siguiente análisis.
- **Idioma de los nombres de dispositivos**: los nombres que Gladys da a los
  dispositivos al crearlos. Puedes cambiarlos después.
- **Zona horaria**: decide cuándo empieza «hoy». Vacío: la zona horaria del
  servidor Gladys.

## Dispositivos

- **Correo y paquetes**: el resumen de todos los transportistas:
  - _En tránsito_: cada paquete que sigue en camino;
  - _Llega hoy_: paquetes anunciados «en reparto» hoy;
  - _Entregados hoy_;
  - _Por recoger_: paquetes en un casillero, un punto de recogida o una
    oficina de correos;
  - _Incidencias_: retrasos, intentos de entrega fallidos, devoluciones;
  - _Correo previsto hoy_: las cartas anunciadas por USPS Informed Delivery;
  - _Última actualización_: el último evento de un paquete, en texto.
- **Paquetes – _transportista_**: los mismos cinco contadores para un
  transportista.

Los contadores se recalculan a partir del buzón en cada análisis: un segundo
análisis nunca cuenta dos veces el mismo paquete.

## Escenas

### Disparadores

En el editor de escenas, categoría **Integraciones**:

| Disparador                 | Cuándo                                                |
| -------------------------- | ----------------------------------------------------- |
| Paquete enviado            | llega una confirmación de envío                       |
| Paquete en reparto         | un transportista anuncia una entrega para hoy         |
| Paquete listo para recoger | un paquete espera en un casillero o punto de recogida |
| Paquete entregado          | un transportista confirma una entrega                 |
| Incidencia de entrega      | retraso, intento fallido, devolución al remitente     |
| Correo postal previsto hoy | llega el resumen de USPS Informed Delivery            |

Cada disparador de paquete se puede filtrar por uno o varios transportistas
y pone a disposición de las acciones siguientes:
`{{triggerEvent.data.carrier_name}}`, `{{triggerEvent.data.tracking}}`,
`{{triggerEvent.data.tracking_url}}`, `{{triggerEvent.data.pickup_code}}` y
`{{triggerEvent.data.subject}}`. Cada paso de un paquete se dispara una sola
vez, reinicios incluidos; los correos que ya están en el buzón al instalar la
integración no disparan nada.

Ejemplo: _Paquete listo para recoger_ → enviar el mensaje «Tu paquete de
{{triggerEvent.data.carrier_name}} te espera, código
{{triggerEvent.data.pickup_code}}».

### Acciones

- **Analizar el buzón (paquetes)**: lee el buzón ahora y devuelve los
  contadores.
- **Obtener los contadores de paquetes**: inmediato, los contadores del
  último análisis.

Las dos pueden apuntar a un transportista y devuelven `arriving_today`,
`in_transit`, `pickup`, `delivered`, `exception`, `mail`, `expected_today`
(verdadero si un paquete llega hoy o espera a ser recogido) y `summary`, una
frase lista para enviar en el idioma de la configuración («Paquetes: 2
llega(n) hoy, 1 por recoger.»). Ejemplo: cada mañana a las 8, _Obtener los
contadores de paquetes_, después «Continuar solo si» `expected_today` es
verdadero, y después enviar el `summary` a la familia.

## Widgets del panel

- **Paquetes de hoy**: los contadores en mosaicos, el estado del buzón, la
  hora del último análisis y un botón **Analizar ahora**.
- **Seguimiento**: los paquetes en camino y las entregas del día, con el
  número de seguimiento, el código de recogida y un enlace a la página de
  seguimiento del transportista.

Los dos pueden mostrar todos los transportistas o uno solo (ajustes del
widget).

## Solución de problemas

- **«El servidor de correo rechazó el usuario o la contraseña»**: Gmail,
  iCloud y Yahoo exigen una contraseña de aplicación, y para crearla hay que
  activar la verificación en dos pasos.
- **«La carpeta … no existe»**: los nombres de carpeta distinguen mayúsculas
  y minúsculas; la carpeta «Todos» de Gmail se llama `[Gmail]/Todos`.
- **Un paquete no se detecta**: comprueba que su transportista está marcado,
  que el correo está en una carpeta analizada y que es más reciente que el
  periodo leído. Los transportistas cambian a veces sus textos: abre una
  incidencia en
  [GitHub](https://github.com/gboulvin/Gladys-Mail-and-Packages/issues) con
  la dirección del remitente y el asunto del correo (quita tus datos
  personales).
- **Registros**: en Gladys, abre la página **Supervisión** de la
  integración. Pon la variable `LOG_LEVEL` en `debug` para más detalles; la
  contraseña nunca se registra.
