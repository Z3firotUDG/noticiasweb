export default function Header() {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 20px",
        borderBottom: "1px solid #ccc",
      }}
    >
      {/* LOGO */}
      <div style={{ fontSize: "28px", fontWeight: "bold" }}>
        NOTIWeb
      </div>

      {/* BUSCADOR */}
      <div>
        <input
          type="text"
          placeholder="Buscar..."
          style={{
            padding: "8px 12px",
            width: "250px",
            borderRadius: "4px",
            border: "1px solid #aaa",
          }}
        />
      </div>

      {/* BOTÓN LOGIN */}
      <button
        style={{
          padding: "8px 15px",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Iniciar sesión
      </button>
    </header>
  );
}
