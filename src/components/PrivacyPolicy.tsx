import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Shield, Mail, Lock, Eye, UserCheck, FileText, AlertCircle } from 'lucide-react';

interface PrivacyPolicyProps {
  onNavigateHome: () => void;
}

interface SectionProps {
  id: string;
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const Section: React.FC<SectionProps> = ({ id, icon, title, children, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div id={id} className="border border-[#121E2B]/10 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 bg-white hover:bg-[#FDF5EC] transition-colors text-left cursor-pointer group"
      >
        <div className="flex items-center gap-3">
          <span className="text-[#FA8028]">{icon}</span>
          <span className="font-bold text-[#121E2B] text-base group-hover:text-[#FA8028] transition-colors">{title}</span>
        </div>
        <span className="text-[#121E2B]/40">
          {open ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </span>
      </button>
      {open && (
        <div className="px-6 py-5 bg-[#FAFAFA] border-t border-[#121E2B]/8 text-[#121E2B]/80 text-sm leading-relaxed space-y-3">
          {children}
        </div>
      )}
    </div>
  );
};

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onNavigateHome }) => {
  const lastUpdated = '27 de agosto de 2025';

  return (
    <div className="bg-[#FAF9F5] min-h-screen font-outfit text-[#121E2B]">
      
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-[#121E2B] to-[#2C3E50] text-white pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-[#FA8028] text-xs font-bold uppercase tracking-widest">
            <Shield className="w-4 h-4" />
            <span>Aviso de Privacidad</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Privacidad y Protección<br className="hidden sm:inline" /> de Datos Personales
          </h1>
          <p className="text-white/70 text-base max-w-2xl leading-relaxed font-normal">
            En cumplimiento con la <strong className="text-white/90">Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)</strong> y su Reglamento, le informamos cómo tratamos su información personal.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-white/50">
            <span>Última actualización: {lastUpdated}</span>
            <span className="hidden sm:inline">·</span>
            <span>Aplica a residentes en México</span>
            <span className="hidden sm:inline">·</span>
            <span>Conforme a la LFPDPPP (DOF 05/07/2010)</span>
          </div>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="bg-[#FFF3E0] border border-[#FA8028]/30 rounded-2xl px-5 py-4 flex items-start gap-3 shadow-md">
          <AlertCircle className="w-5 h-5 text-[#FA8028] flex-shrink-0 mt-0.5" />
          <p className="text-sm text-[#7A4100] leading-relaxed">
            <strong>Importante:</strong> Al proporcionar sus datos a través de cualquier formulario de este sitio web, usted otorga su consentimiento expreso para el tratamiento de sus datos personales conforme a los términos descritos en este aviso.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-4">

        {/* Identidad del Responsable */}
        <Section
          id="responsable"
          icon={<UserCheck className="w-5 h-5" />}
          title="I. Identidad y Domicilio del Responsable"
          defaultOpen={true}
        >
          <p>
            El responsable del tratamiento de sus datos personales es <strong>Espacio Público</strong> (en adelante, "Espacio Público" o "el Responsable"), con domicilio en la Ciudad de México, México.
          </p>
          <p>
            Para cualquier comunicación relacionada con este Aviso de Privacidad o el ejercicio de sus derechos ARCO, puede contactarnos a través de:
          </p>
          <ul className="list-none space-y-1.5 pl-0">
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#FA8028] flex-shrink-0" />
              <span>Correo electrónico: <strong>contacto@espaciopublico.mx</strong></span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-4 h-4 text-[#FA8028] flex-shrink-0 text-center font-bold">🌐</span>
              <span>Sitio web: <strong>www.espaciopublico.mx</strong></span>
            </li>
          </ul>
          <p className="text-xs text-[#121E2B]/50 pt-1">
            El Responsable dará respuesta a sus solicitudes dentro de los plazos establecidos por la LFPDPPP.
          </p>
        </Section>

        {/* Datos Personales Recabados */}
        <Section
          id="datos"
          icon={<FileText className="w-5 h-5" />}
          title="II. Datos Personales que Recabamos"
          defaultOpen={true}
        >
          <p>
            Para llevar a cabo las finalidades descritas en este aviso, recabamos las siguientes categorías de datos personales a través de los formularios de nuestro sitio web:
          </p>
          <div className="grid sm:grid-cols-2 gap-3 pt-1">
            {[
              { cat: 'Datos de identificación', items: ['Nombre completo'] },
              { cat: 'Datos de contacto', items: ['Correo electrónico'] },
              { cat: 'Datos laborales y profesionales', items: ['Puesto o rol que desempeña', 'Nombre de la organización o empresa', 'Ciudad y estado'] },
              { cat: 'Datos de la solicitud', items: ['Descripción de la problemática o necesidad', 'Fecha y hora preferida para cita', 'Notas adicionales (opcional)'] },
            ].map((group) => (
              <div key={group.cat} className="bg-white rounded-xl p-4 border border-[#121E2B]/8">
                <p className="font-bold text-xs uppercase tracking-wider text-[#FA8028] mb-2">{group.cat}</p>
                <ul className="space-y-1">
                  {group.items.map(item => (
                    <li key={item} className="flex items-start gap-1.5 text-xs">
                      <span className="text-[#FA8028] mt-0.5 flex-shrink-0">›</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="bg-[#E8F4FD] border border-blue-200 rounded-lg px-4 py-2.5 text-xs text-blue-800 mt-2">
            <strong>Datos sensibles:</strong> Espacio Público <strong>NO recaba</strong> datos personales considerados sensibles en términos del artículo 3, fracción VI de la LFPDPPP (origen racial, estado de salud, creencias religiosas, datos genéticos, etc.).
          </p>
        </Section>

        {/* Finalidades del Tratamiento */}
        <Section
          id="finalidades"
          icon={<Eye className="w-5 h-5" />}
          title="III. Finalidades del Tratamiento"
        >
          <p>
            Sus datos personales serán utilizados exclusivamente para las siguientes <strong>finalidades primarias</strong>, las cuales son necesarias para cumplir con la relación que origina la recopilación de sus datos:
          </p>
          <div className="space-y-2">
            {[
              {
                num: '01',
                title: 'Gestión comercial y prospección de ventas',
                desc: 'Contactarle para presentar los servicios de consultoría y fortalecimiento estratégico de Espacio Público, así como para agendar y confirmar sesiones de diagnóstico o asesoría.',
              },
              {
                num: '02',
                title: 'Seguimiento de propuestas comerciales',
                desc: 'Dar seguimiento a cotizaciones, propuestas de trabajo y acuerdos comerciales derivados del primer contacto.',
              },
              {
                num: '03',
                title: 'Envío de materiales solicitados',
                desc: 'Remitir por correo electrónico los recursos, playbooks, guías e informes descargados a través del sitio web, conforme a su solicitud explícita.',
              },
              {
                num: '04',
                title: 'Comunicaciones de confirmación',
                desc: 'Enviar correos de confirmación de sesión agendada, incluyendo enlace de videollamada, fecha y hora.',
              },
            ].map((f) => (
              <div key={f.num} className="flex gap-3 bg-white rounded-xl p-4 border border-[#121E2B]/8">
                <div className="text-[#FA8028] font-extrabold text-lg leading-none w-8 flex-shrink-0">{f.num}</div>
                <div>
                  <p className="font-bold text-sm text-[#121E2B]">{f.title}</p>
                  <p className="text-xs text-[#121E2B]/70 mt-0.5 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="pt-2">
            <strong>Finalidades secundarias:</strong> Espacio Público podrá también utilizar sus datos para el envío de contenido educativo, boletines informativos y actualizaciones de recursos, siempre que usted no haya manifestado oposición a estas finalidades. Puede oponerse en cualquier momento escribiendo a nuestro correo electrónico.
          </p>
        </Section>

        {/* Transferencia de Datos */}
        <Section
          id="transferencia"
          icon={<Lock className="w-5 h-5" />}
          title="IV. Transferencia de Datos a Terceros"
        >
          <div className="bg-[#F0FDF4] border border-green-200 rounded-xl px-5 py-4">
            <p className="font-bold text-green-800 text-sm mb-1">🔒 Sin transferencias a terceros</p>
            <p className="text-green-700 text-sm leading-relaxed">
              Espacio Público <strong>NO comparte, vende, cede, ni transfiere</strong> sus datos personales a terceros con fines comerciales propios, de publicidad o mercadotecnia de terceras personas.
            </p>
          </div>
          <p>
            Sus datos se mantienen dentro de los sistemas de Espacio Público y los proveedores de tecnología estrictamente necesarios para operar el sitio web (como plataformas de almacenamiento de formularios y envío de correo electrónico transaccional). Dichos proveedores actúan exclusivamente como <strong>encargados del tratamiento</strong> bajo instrucciones del Responsable y no tienen permitido usar sus datos para fines propios.
          </p>
          <p>
            Las únicas excepciones a la no transferencia son aquellas previstas en el <strong>artículo 37 de la LFPDPPP</strong>, que no requieren consentimiento del titular:
          </p>
          <ul className="space-y-1 pl-0">
            {[
              'Cuando la transferencia sea necesaria para el cumplimiento de una obligación legal o resolución de autoridad competente.',
              'Cuando sea necesaria para la prevención o el diagnóstico médico urgente.',
              'Cuando la transferencia sea acordada en un tratado internacional del que México sea parte.',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="text-[#FA8028] font-bold flex-shrink-0">·</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Derechos ARCO */}
        <Section
          id="arco"
          icon={<Shield className="w-5 h-5" />}
          title="V. Derechos ARCO y Cómo Ejercerlos"
        >
          <p>
            De conformidad con los artículos 28 al 37 de la LFPDPPP, usted tiene derecho a:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { letra: 'A', nombre: 'Acceso', desc: 'Conocer qué datos personales tenemos de usted, para qué los usamos y las condiciones del uso que les damos.' },
              { letra: 'R', nombre: 'Rectificación', desc: 'Solicitar la corrección de sus datos cuando sean inexactos, incompletos o desactualizados.' },
              { letra: 'C', nombre: 'Cancelación', desc: 'Solicitar que eliminemos sus datos de nuestra base cuando considere que no están siendo tratados conforme a este aviso.' },
              { letra: 'O', nombre: 'Oposición', desc: 'Oponerse al uso de sus datos para finalidades secundarias o en situaciones específicas que causen un perjuicio legítimo.' },
            ].map((d) => (
              <div key={d.letra} className="bg-white rounded-xl p-4 border border-[#121E2B]/8 flex gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FA8028] text-white font-extrabold text-lg flex items-center justify-center flex-shrink-0">
                  {d.letra}
                </div>
                <div>
                  <p className="font-bold text-sm">{d.nombre}</p>
                  <p className="text-xs text-[#121E2B]/70 mt-0.5 leading-relaxed">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-[#FAF5FF] border border-purple-200 rounded-xl px-5 py-4 mt-2">
            <p className="font-bold text-purple-800 text-sm mb-1">¿Cómo ejercer sus derechos ARCO?</p>
            <p className="text-purple-700 text-sm leading-relaxed">
              Envíe un correo a <strong>contacto@espaciopublico.mx</strong> con el asunto "Ejercicio de Derechos ARCO", indicando: (1) nombre completo, (2) correo de contacto, (3) derecho que desea ejercer y (4) descripción clara de su solicitud. Recibirá respuesta en un plazo máximo de <strong>20 días hábiles</strong>.
            </p>
          </div>
          <p className="text-xs text-[#121E2B]/50">
            Si considera que su solicitud no fue atendida adecuadamente, tiene derecho a acudir al <strong>Instituto Nacional de Transparencia, Acceso a la Información y Protección de Datos Personales (INAI)</strong> en <a href="https://www.inai.org.mx" target="_blank" rel="noopener noreferrer" className="text-[#FA8028] underline">www.inai.org.mx</a>.
          </p>
        </Section>

        {/* Cookies y Tecnologías */}
        <Section
          id="cookies"
          icon={<FileText className="w-5 h-5" />}
          title="VI. Uso de Cookies y Tecnologías de Rastreo"
        >
          <p>
            Este sitio web puede utilizar cookies y tecnologías de seguimiento similares (como almacenamiento local del navegador) con las siguientes finalidades:
          </p>
          <ul className="space-y-2">
            {[
              { tipo: 'Cookies técnicas (necesarias)', desc: 'Permiten el funcionamiento básico del sitio, como recordar si el usuario ya completó un formulario de descarga para no pedirle los datos nuevamente.' },
              { tipo: 'Cookies de análisis (opcionales)', desc: 'En caso de habilitarse herramientas de análisis web, permitirían obtener estadísticas anónimas de uso para mejorar el sitio. No se comparte información identificable.' },
            ].map((c) => (
              <li key={c.tipo} className="flex items-start gap-2 text-sm list-none">
                <span className="text-[#FA8028] font-bold flex-shrink-0 mt-0.5">›</span>
                <span><strong>{c.tipo}:</strong> {c.desc}</span>
              </li>
            ))}
          </ul>
          <p>
            Puede configurar su navegador para rechazar cookies. Sin embargo, esto puede afectar la funcionalidad del sitio web.
          </p>
        </Section>

        {/* Seguridad */}
        <Section
          id="seguridad"
          icon={<Lock className="w-5 h-5" />}
          title="VII. Medidas de Seguridad"
        >
          <p>
            Espacio Público ha implementado medidas de seguridad administrativas, técnicas y físicas para proteger sus datos personales contra daño, pérdida, alteración, destrucción o acceso no autorizado, conforme al <strong>artículo 19 de la LFPDPPP</strong>:
          </p>
          <ul className="space-y-1.5">
            {[
              'Transmisión de datos mediante protocolo HTTPS con cifrado SSL/TLS.',
              'Acceso restringido a los datos únicamente al personal autorizado de Espacio Público.',
              'Almacenamiento en plataformas con certificaciones de seguridad internacionales.',
              'Revisión periódica de las políticas de acceso y control de datos.',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm list-none">
                <span className="text-green-500 font-bold flex-shrink-0 mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Cambios al Aviso */}
        <Section
          id="cambios"
          icon={<AlertCircle className="w-5 h-5" />}
          title="VIII. Cambios al Aviso de Privacidad"
        >
          <p>
            Este Aviso de Privacidad puede ser modificado, cambiado, complementado o actualizado en cualquier momento, en respuesta a novedades legislativas, políticas internas o nuevos requerimientos para la prestación de nuestros servicios.
          </p>
          <p>
            Las modificaciones estarán disponibles a través de los siguientes medios:
          </p>
          <ul className="space-y-1">
            {[
              'Publicación en este mismo sitio web, en la sección "Privacidad y Protección de Datos".',
              'Notificación por correo electrónico a los titulares que hayan proporcionado su dirección de correo.',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm list-none">
                <span className="text-[#FA8028] font-bold flex-shrink-0 mt-0.5">·</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p>
            La fecha de la última actualización siempre estará visible al inicio de este documento. Si no manifiesta oposición en un plazo de <strong>15 días hábiles</strong> tras la notificación del cambio, se entenderá que consiente las modificaciones.
          </p>
        </Section>

        {/* Consentimiento */}
        <div className="bg-gradient-to-br from-[#121E2B] to-[#2C3E50] text-white rounded-2xl p-6 sm:p-8 text-center space-y-3">
          <Shield className="w-10 h-10 text-[#FA8028] mx-auto" />
          <h2 className="text-xl font-extrabold">Su privacidad es nuestra prioridad</h2>
          <p className="text-white/70 text-sm max-w-lg mx-auto leading-relaxed">
            Al proporcionar sus datos, usted reconoce haber leído y comprendido el presente Aviso de Privacidad y otorga su consentimiento libre, específico, informado e inequívoco para el tratamiento de sus datos personales conforme a lo aquí descrito.
          </p>
          <p className="text-white/50 text-xs">
            Conforme al artículo 8 de la LFPDPPP, el consentimiento puede ser tácito o expreso según la finalidad del tratamiento.
          </p>
          <button
            onClick={onNavigateHome}
            className="mt-2 inline-block px-6 py-2.5 rounded-full bg-[#FA8028] hover:bg-[#e06b1a] text-white text-sm font-bold transition-all hover:scale-105 cursor-pointer"
          >
            ← Volver al inicio
          </button>
        </div>

        {/* Footer legal note */}
        <p className="text-center text-xs text-[#121E2B]/40 pt-4 pb-8">
          Aviso de Privacidad elaborado conforme a la <em>Ley Federal de Protección de Datos Personales en Posesión de los Particulares</em> (DOF 05-07-2010), su <em>Reglamento</em> (DOF 21-12-2011) y los <em>Lineamientos del Aviso de Privacidad</em> (DOF 17-01-2013).
        </p>

      </div>
    </div>
  );
};
