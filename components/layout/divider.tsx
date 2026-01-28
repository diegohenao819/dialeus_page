const Divider = () => {
  return (
    <section className="w-full bg-gray-950 py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end gap-10">
        {/* 1. IZQUIERDA: Estilo "Block" idéntico a la imagen */}
        <div className="shrink-0 leading-none">
          <div className="text-white text-5xl md:text-6xl font-black uppercase tracking-tighter">
            NUEVA
          </div>
          <div className="text-blue-600 text-5xl md:text-6xl font-black uppercase tracking-tighter">
            MÚSICA
          </div>
        </div>

        {/* 2. CENTRO: Línea Sutil */}
        {/* Usamos h-px (1 pixel) y un color muy oscuro (gray-800) para ese look fino */}
        <div className="hidden md:block flex-1 h-px bg-gray-800 mb-4"></div>

        {/* 3. DERECHA: Texto descriptivo */}
        <div className="max-w-sm text-gray-400 text-sm md:text-right leading-relaxed mb-1">
          Melancolía, ritmo y alma. Escucha mis últimas composiciones y conecta
          con la historia.
        </div>
      </div>
    </section>
  );
};

export default Divider;
