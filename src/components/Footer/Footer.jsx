import { Link } from 'react-router-dom';

const Footer = () => {
  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('¡Gracias por suscribirte a nuestro boletín!');
    e.target.reset();
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Sección Superior: 3 Columnas en escritorio, 1 en móvil */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-slate-800">
          
          {/* Columna 1: Contacto */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-white tracking-wide">
              Contacto y Sedes
            </h3>
            <div className="space-y-2 text-sm text-slate-400">
              <p>
                <strong className="text-slate-200">Sede Central:</strong> Av. Rivadavia 1238, CABA
              </p>
              <p>
                <strong className="text-slate-200">Sucursal Norte:</strong> Av. Rocca 456, Campana
              </p>
              <p>
                <strong className="text-slate-200">Teléfono:</strong> +123 456 7890
              </p>
              <p>
                <strong className="text-slate-200">Email:</strong>{' '}
                <a href="mailto:contacto@empresa.com" className="hover:text-blue-400 transition-colors">
                  contacto@empresa.com
                </a>
              </p>
            </div>
          </div>

          {/* Columna 2: Enlaces Legales */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-white tracking-wide">
              Enlaces Legales
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/PolíticasdePrivacidad" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Políticas de Privacidad
                </Link>
              </li>
              <li>
                <Link to="/Terminos y Condiciones" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link to="/PoliticadeCookies" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link to="/SoporteTecnico" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Soporte Técnico
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Boletín Informativo */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-white tracking-wide">
              Boletín Informativo
            </h3>
            <p className="text-sm text-slate-400">
              Suscríbete para recibir las últimas novedades y ofertas.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 pt-1">
              <input
                type="email"
                placeholder="Tu correo electrónico"
                required
                className="w-full px-3.5 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Suscribirse
              </button>
            </form>
          </div>

        </div>

        {/* Sección Media: Equipo Directivo */}
        <div className="py-10 border-b border-slate-800">
          <h3 className="text-lg font-semibold text-white text-center mb-6 tracking-wide">
            Nuestro Equipo Directivo
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            {/* Tarjeta 1 */}
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-5 text-center hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 mx-auto mb-3 bg-slate-700 rounded-full flex items-center justify-center text-2xl">
                👤
              </div>
              <h4 className="font-semibold text-white">Ana Martínez</h4>
              <p className="text-xs font-medium text-blue-400 uppercase tracking-wider mt-1">
                Directora Ejecutiva
              </p>
              <p className="text-sm text-slate-400 mt-2">ana@empresa.com</p>
            </div>

            {/* Tarjeta 2 */}
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-5 text-center hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 mx-auto mb-3 bg-slate-700 rounded-full flex items-center justify-center text-2xl">
                👤
              </div>
              <h4 className="font-semibold text-white">Walter Gimenez</h4>
              <p className="text-xs font-medium text-blue-400 uppercase tracking-wider mt-1">
                Director de Tecnología
              </p>
              <p className="text-sm text-slate-400 mt-2">walter@empresa.com</p>
            </div>

            {/* Tarjeta 3 */}
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-5 text-center hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 mx-auto mb-3 bg-slate-700 rounded-full flex items-center justify-center text-2xl">
                👤
              </div>
              <h4 className="font-semibold text-white">Sofía Rodríguez</h4>
              <p className="text-xs font-medium text-blue-400 uppercase tracking-wider mt-1">
                Gerente de Marketing
              </p>
              <p className="text-sm text-slate-400 mt-2">sofia@empresa.com</p>
            </div>

          </div>
        </div>

        {/* Sección Inferior: Copyright */}
        <div className="pt-8 text-center text-sm text-slate-500">
          <p>&copy; 2026 Empresa S.A. Todos los derechos reservados.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
