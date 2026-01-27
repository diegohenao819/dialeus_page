# Configuración de Sistema de Contacto - Instrucciones Finales

## ✅ Lo que ya está hecho:

1. ✓ Instaladas las dependencias (Nodemailer)
2. ✓ Creado archivo `.env.local` con variables de entorno
3. ✓ Creada ruta API `/api/contact` para procesar formularios
4. ✓ Creada página `/sobre-mi` con información del artista
5. ✓ Creada página `/contacto` con formulario funcional
6. ✓ Actualizada navbar con links funcionales

---

## 🔧 Pasos finales para activar el envío de emails:

### Paso 1: Generar contraseña de aplicación de Gmail

1. Abre tu cuenta Google en [myaccount.google.com](https://myaccount.google.com)
2. Ve a **Seguridad** en el menú izquierdo
3. Activa "Verificación en dos pasos" (si no lo has hecho)
4. Ve a **Contraseñas de aplicaciones**
5. Selecciona:
   - **App**: Mail
   - **Dispositivo**: Windows / Mac / Linux
6. Se generará una contraseña de 16 caracteres
7. Copia esa contraseña

### Paso 2: Configurar `.env.local`

Abre el archivo `.env.local` en la raíz del proyecto y reemplaza:

```
SMTP_EMAIL=diegohenao819@gmail.com
SMTP_PASSWORD=tu_contraseña_de_aplicacion_aqui
NEXT_PUBLIC_CONTACT_EMAIL=diegohenao819@gmail.com
```

Con:

```
SMTP_EMAIL=diegohenao819@gmail.com
SMTP_PASSWORD=[LA_CONTRASEÑA_QUE_COPIASTE_DE_GMAIL]
NEXT_PUBLIC_CONTACT_EMAIL=diegohenao819@gmail.com
```

**IMPORTANTE**:

- No compartas este archivo con nadie
- No lo subas a git (ya está en `.gitignore`)
- La contraseña es solo para tu app, no es tu contraseña de Gmail normal

### Paso 3: Reinicia el servidor

Detén el servidor de Next.js (si está corriendo) y reinicialo:

```bash
npm run dev
```

### Paso 4: Prueba el formulario

1. Ve a `http://localhost:3000/contacto`
2. Completa el formulario con un mensaje de prueba
3. Envía y verifica que recibes el email en diegohenao819@gmail.com

---

## 📍 URLs de las nuevas páginas:

- **Música (inicio)**: `http://localhost:3000/`
- **Sobre mí**: `http://localhost:3000/sobre-mi`
- **Contacto**: `http://localhost:3000/contacto`

---

## 🎯 Características del formulario:

✓ Validación de campos (todos obligatorios)
✓ Mensajes de éxito/error en la UI
✓ Email de respuesta (reply-to automático)
✓ Prevención de envíos duplicados
✓ Manejo de errores de conexión
✓ Diseño responsive
✓ Animaciones suaves

---

## 🔒 Seguridad:

- Las credenciales están en `.env.local` (no versionadas en git)
- El servidor Next.js maneja los emails (no expones credenciales al cliente)
- Se valida el email antes de enviar

---

## ❓ ¿Problemas?

Si el formulario no envía emails:

1. **Verifica que `.env.local` existe** en la raíz del proyecto
2. **Revisa que la contraseña es correcta** en Google
3. **Comprueba que Nodemailer está instalado**: `npm list nodemailer`
4. **Reinicia el servidor**: Detén y ejecuta `npm run dev` nuevamente
5. **Revisa la consola del servidor** para ver los errores de conexión

---

¡Todo está listo! 🚀
