# Estructura de los Modals en mockup-app

## Ubicación de los archivos

Los modals dedicados para los componentes de transporte están organizados en la siguiente carpeta:

```
mockup-app/
└── src/
    └── components/
        └── modals/
            ├── TransportComponent1Modal.tsx
            └── TransportComponent2Modal.tsx
```

Cada archivo contiene un componente React independiente para el modal de cada componente de transporte.

---

## Uso de `<TransportComponent1Modal />` en CriptogramasPage

El modal se utiliza así:

```tsx
<TransportComponent1Modal
  isOpen={isComp1ModalOpen}
  onClose={() => setIsComp1ModalOpen(false)}
  user={modalUser1}
  password={modalPass1}
  onPasswordChange={setModalPass1}
  componentValue={modalComp1}
  onComponentValueChange={setModalComp1}
  disabled={!modalComp1.trim() || !modalPass1.trim()}
  onSave={saveTransportComponent1}
  generateKcv={generateComponentKcvMock}
/>
```

### Explicación línea por línea

- **isOpen={isComp1ModalOpen}**
  - Controla si el modal está visible o no. Si `isComp1ModalOpen` es `true`, el modal se muestra.

- **onClose={() => setIsComp1ModalOpen(false)}**
  - Función que se ejecuta cuando el usuario cierra el modal (por ejemplo, al hacer clic en la "X" o fuera del modal). Cambia el estado para ocultar el modal.

- **user={modalUser1}**
  - Valor actual del usuario para el componente 1. Se muestra en el campo correspondiente dentro del modal.

- **password={modalPass1}**
  - Valor actual de la contraseña para el componente 1. Se muestra y edita en el modal.

- **onPasswordChange={setModalPass1}**
  - Función que actualiza el estado de la contraseña cuando el usuario la escribe o la cambia en el input del modal.

- **componentValue={modalComp1}**
  - Valor actual del componente de transporte 1. Se muestra y edita en el modal.

- **onComponentValueChange={setModalComp1}**
  - Función que actualiza el estado del valor del componente cuando el usuario lo escribe o lo cambia en el input del modal.

- **disabled={!modalComp1.trim() || !modalPass1.trim()}**
  - Si alguno de los campos requeridos está vacío, el botón de guardar dentro del modal se deshabilita para evitar guardar datos incompletos.

- **onSave={saveTransportComponent1}**
  - Función que se ejecuta cuando el usuario hace clic en "Guardar" dentro del modal. Guarda los datos ingresados y cierra el modal.

- **generateKcv={generateComponentKcvMock}**
  - Función que genera el KCV (Key Check Value) en tiempo real a partir del valor del componente ingresado. Se usa para mostrar el KCV calculado en el modal.

---

## Resumen

- Cada modal está en su propio archivo dentro de `src/components/modals/`.
- Los props permiten controlar completamente el estado y las acciones del modal desde el componente padre (`CriptogramasPage`).
- El modal es reutilizable y desacoplado de la lógica principal, lo que facilita el mantenimiento y la extensión del código.

---

¿Quieres una explicación similar para el modal 2 o para otro componente?