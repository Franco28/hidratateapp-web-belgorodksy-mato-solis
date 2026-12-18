import { useState } from "react";

export function CampoContrasena({ id, ...atributos }) {
  const [visible, setVisible] = useState(false);
  const accion = visible ? "Ocultar contraseña" : "Mostrar contraseña";

  return (
    <div className="campo-contrasena">
      <input
        {...atributos}
        id={id}
        type={visible ? "text" : "password"}
        autoCapitalize="none"
        spellCheck={false}
      />
      <button
        type="button"
        aria-controls={id}
        aria-label={accion}
        title={accion}
        onClick={() => setVisible((anterior) => !anterior)}
      >
        <svg
          aria-hidden="true"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 12Q6 5 12 5T22 12Q18 19 12 19T2 12Z" />
          <circle cx="12" cy="12" r="3" />
          {visible && <path d="M3 3L21 21" />}
        </svg>
      </button>
    </div>
  );
}
