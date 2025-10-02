import { motion } from "framer-motion";
import { CheckCircle, Phone, Mail } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow-md p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-700">Servicios de Planillas & RRHH</h1>
        <a
          href="https://wa.me/51992713447?text=Hola%20Jesús,%20estoy%20interesado%20en%20tu%20servicio%20de%20planillas"
          target="_blank"
          className="bg-green-500 px-4 py-2 rounded text-white hover:bg-green-600"
        >
          WhatsApp
        </a>
      </header>

      <section className="p-12 text-center bg-gradient-to-r from-blue-500 to-blue-700 text-white">
        <motion.h2
          className="text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Optimiza tu gestión de planillas y RRHH
        </motion.h2>
        <p className="text-lg mb-6">
          Evita multas y errores con un servicio profesional adaptado a tu empresa: MYPE, Régimen General u otros regímenes.
        </p>
        <a
          href="mailto:Jgalarretua1@gmail.com"
          className="bg-white text-blue-700 px-4 py-2 rounded hover:bg-gray-200"
        >
          Enviar correo
        </a>
      </section>

      <section className="p-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {["Gestión de Planillas", "Liquidaciones y CTS", "Asesoría Laboral"].map((service, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2 }}
          >
            <div className="rounded-2xl shadow-md bg-white p-6">
              <CheckCircle className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{service}</h3>
              <p className="text-gray-600">
                {service === "Gestión de Planillas"
                  ? "Registro en T-Registro, Plame y reportes completos para MYPE, Régimen General u otros regímenes."
                  : service === "Liquidaciones y CTS"
                  ? "Cálculo de beneficios sociales y liquidaciones precisas para cualquier régimen laboral."
                  : "Asesoría legal y laboral para empresas en distintos regímenes."}
              </p>
            </div>
          </motion.div>
        ))}
      </section>

      <section className="bg-gray-100 p-12 text-center">
        <h2 className="text-3xl font-bold mb-6">Contáctame</h2>
        <div className="flex flex-col items-center space-y-4">
          <p className="flex items-center space-x-2">
            <Phone className="text-blue-600" />
            <span>+51 992 713 447</span>
          </p>
          <p className="flex items-center space-x-2">
            <Mail className="text-blue-600" />
            <span>Jgalarretua1@gmail.com</span>
          </p>
        </div>
      </section>

      <footer className="bg-blue-700 text-white text-center p-4">
        © {new Date().getFullYear()} Jesús Galarreta - Servicios de RRHH
      </footer>
    </div>
  );
}
