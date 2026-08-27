import emailjs from '@emailjs/browser';

// ─── Airtable ────────────────────────────────────────────────────────────────
const AIRTABLE_API_KEY  = import.meta.env.VITE_AIRTABLE_API_KEY  as string;
const AIRTABLE_BASE_ID  = import.meta.env.VITE_AIRTABLE_BASE_ID  as string;
const AIRTABLE_TABLE    = import.meta.env.VITE_AIRTABLE_TABLE     as string || 'Leads';

// ─── EmailJS ─────────────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  as string;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  as string;

// ─── LocalStorage ────────────────────────────────────────────────────────────
const LS_KEY = 'ep_comunidad_registrado';
const LS_EMAIL_KEY = 'ep_comunidad_email';
const LS_NAME_KEY  = 'ep_comunidad_nombre';
const LS_ROLE_KEY  = 'ep_comunidad_puesto';
const LS_ORG_KEY   = 'ep_comunidad_organizacion';

export function isRegistered(): boolean {
  return localStorage.getItem(LS_KEY) === 'true';
}

export function markRegistered(
  nombre: string,
  correo: string,
  puesto?: string,
  organizacion?: string
): void {
  localStorage.setItem(LS_KEY, 'true');
  localStorage.setItem(LS_EMAIL_KEY, correo);
  localStorage.setItem(LS_NAME_KEY, nombre);
  if (puesto) localStorage.setItem(LS_ROLE_KEY, puesto);
  if (organizacion) localStorage.setItem(LS_ORG_KEY, organizacion);
}

export function getStoredName(): string {
  return localStorage.getItem(LS_NAME_KEY) || '';
}

// ─── Airtable ─────────────────────────────────────────────────────────────────
export async function saveLeadToAirtable(
  nombre: string,
  correo: string,
  puesto: string,
  organizacion: string,
  recursoEntrada: string,
): Promise<void> {
  if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) {
    console.warn('[leadService] Airtable env vars not configured — skipping save.');
    return;
  }

  const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(AIRTABLE_TABLE)}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${AIRTABLE_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      fields: {
        Nombre: nombre,
        Correo: correo,
        Puesto: puesto,
        'Organización': organizacion,
        'Fecha de Registro': new Date().toISOString().split('T')[0],
        'Recurso de Entrada': recursoEntrada,
      },
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Airtable error ${response.status}: ${err}`);
  }
}

// ─── EmailJS ──────────────────────────────────────────────────────────────────
export async function sendDownloadEmail(
  toName: string,
  toEmail: string,
  resourceName: string,
  downloadLink: string,
  puesto?: string,
  organizacion?: string,
): Promise<void> {
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    console.warn('[leadService] EmailJS env vars not configured — skipping email.');
    return;
  }

  await emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    {
      to_name:       toName,
      to_email:      toEmail,
      user_role:     puesto || '',
      organization:  organizacion || '',
      resource_name: resourceName,
      download_link: downloadLink,
      reply_to:      'hola@espaciopublico.mx',
    },
    { publicKey: EMAILJS_PUBLIC_KEY },
  );
}

// ─── Combined ─────────────────────────────────────────────────────────────────
export async function registerAndDeliver(
  nombre: string,
  correo: string,
  puesto: string,
  organizacion: string,
  resourceTitle: string,
  downloadLink: string,
): Promise<void> {
  // Run both in parallel — Airtable failure should not block email delivery
  await Promise.allSettled([
    saveLeadToAirtable(nombre, correo, puesto, organizacion, resourceTitle),
    sendDownloadEmail(nombre, correo, resourceTitle, downloadLink, puesto, organizacion),
  ]);

  markRegistered(nombre, correo, puesto, organizacion);
}

// ─── Citas / Bookings ────────────────────────────────────────────────────────
export interface BookingPayload {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  orgName: string;
  orgType: string;
  orgCity: string;
  orgState: string;
  orgCause: string;
  challenge: string;
  date: string;
  time: string;
  notes?: string;
  meetLink: string;
}

export function generateMeetingLink(orgName: string, id: string): string {
  const cleanOrg = (orgName || 'Sesion')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]/g, '');
  return `https://meet.jit.si/EspacioPublico-${cleanOrg || 'Consulta'}-${id.slice(-6)}`;
}

export async function saveBookingToAirtable(booking: BookingPayload): Promise<void> {
  if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) {
    console.warn('[leadService] Airtable credentials missing — skipping booking save.');
    return;
  }

  // Table ID for Citas / Bookings
  const tableName = import.meta.env.VITE_AIRTABLE_BOOKINGS_TABLE || 'tblkz6opOErms4WTe';
  const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(tableName)}`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${AIRTABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fields: {
          'Código': booking.id,
          'Nombre': booking.name,
          'Correo': booking.email,
          'Teléfono': booking.phone,
          'Cargo': booking.role,
          'Organización': booking.orgName,
          'Tipo Organización': booking.orgType,
          'Ciudad': booking.orgCity,
          'Estado': booking.orgState,
          'Causa': booking.orgCause,
          'Desafío': booking.challenge,
          'Fecha': booking.date,
          'Hora': booking.time,
          'Liga Videollamada': booking.meetLink,
          'Notas': booking.notes || '',
        },
      }),
    });

    if (!response.ok) {
      console.warn('[leadService] Airtable Citas save failed:', await response.text());
    }
  } catch (err) {
    console.warn('[leadService] Error saving booking to Airtable:', err);
  }
}

export async function sendBookingEmail(booking: BookingPayload): Promise<void> {
  if (!EMAILJS_SERVICE_ID || !EMAILJS_PUBLIC_KEY) {
    console.warn('[leadService] EmailJS env vars missing — skipping booking email.');
    return;
  }

  // Uses booking template if configured, otherwise falls back to template_glgamde
  const templateId = import.meta.env.VITE_EMAILJS_BOOKING_TEMPLATE_ID || 'template_glgamde';
  if (!templateId) return;

  try {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      templateId,
      {
        to_name: booking.name,
        to_email: booking.email,
        phone: booking.phone,
        organization: booking.orgName,
        user_role: booking.role,
        booking_date: booking.date,
        booking_time: booking.time,
        meeting_link: booking.meetLink,
        challenge: booking.challenge,
        reply_to: 'hola@espaciopublico.mx',
      },
      { publicKey: EMAILJS_PUBLIC_KEY },
    );
  } catch (err) {
    console.warn('[leadService] EmailJS booking email error:', err);
  }
}

export function downloadIcsFile(booking: BookingPayload): void {
  // Parse date and time for ICS standard format
  const dateParts = booking.date.split('-');
  const year = dateParts[0] || '2026';
  const month = (dateParts[1] || '08').padStart(2, '0');
  const day = (dateParts[2] || '15').padStart(2, '0');

  // Basic time parsing (e.g. "10:00 AM" or "04:30 PM")
  let hours = 10;
  let minutes = 0;
  if (booking.time) {
    const isPM = booking.time.toUpperCase().includes('PM');
    const timeClean = booking.time.replace(/AM|PM/gi, '').trim();
    const [h, m] = timeClean.split(':');
    hours = parseInt(h, 10) || 10;
    if (isPM && hours < 12) hours += 12;
    if (!isPM && hours === 12) hours = 0;
    minutes = parseInt(m, 10) || 0;
  }

  const pad = (n: number) => n.toString().padStart(2, '0');
  const dtStart = `${year}${month}${day}T${pad(hours)}${pad(minutes)}00`;
  // 30 min duration
  let endHours = hours;
  let endMinutes = minutes + 30;
  if (endMinutes >= 60) {
    endHours += 1;
    endMinutes -= 60;
  }
  const dtEnd = `${year}${month}${day}T${pad(endHours)}${pad(endMinutes)}00`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Espacio Publico//Cita Estrategica//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `UID:cita-${booking.id}@espaciopublico.mx`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:Sesión Estratégica: ${booking.orgName} y Espacio Público`,
    `DESCRIPTION:Sesión de Consultoría Estratégica para ${booking.name} (${booking.orgName}).\\n\\nEnlace de Videollamada: ${booking.meetLink}\\nDesafío: ${booking.challenge}`,
    `LOCATION:${booking.meetLink}`,
    `STATUS:CONFIRMED`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.setAttribute('download', `Cita-EspacioPublico-${booking.date}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ─── Observatorio Solidario ──────────────────────────────────────────────────
export interface ObservatoryPayload {
  orgName: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  fullName: string;
  role: string;
  email: string;
}

export async function saveObservatoryToAirtable(data: ObservatoryPayload): Promise<void> {
  if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) {
    console.warn('[leadService] Airtable credentials missing — skipping observatory save.');
    return;
  }

  const tableName = import.meta.env.VITE_AIRTABLE_OBSERVATORY_TABLE || 'tblX9XClV6Xi19O7s';
  const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(tableName)}`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${AIRTABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fields: {
          'Organización': data.orgName,
          'Dirección': data.address,
          'Colonia': data.neighborhood,
          'Ciudad': data.city,
          'Estado': data.state,
          'Nombre Participante': data.fullName,
          'Cargo': data.role,
          'Correo': data.email,
          'Fecha de Registro': new Date().toISOString().split('T')[0],
        },
      }),
    });

    if (!response.ok) {
      console.warn('[leadService] Airtable Observatorio save failed:', await response.text());
    }
  } catch (err) {
    console.warn('[leadService] Error saving to Observatorio in Airtable:', err);
  }
}

export async function registerObservatory(data: ObservatoryPayload): Promise<void> {
  // Only save to Airtable (no email required)
  await saveObservatoryToAirtable(data);
  markRegistered(data.fullName, data.email, data.role, data.orgName);
}

// ─── Capacitación Gratuita (Anfitriones) ──────────────────────────────────────
export interface TrainingHostPayload {
  orgName: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  fullName: string;
  role: string;
  email: string;
  eventName: string;
  eventType: string;
  orgsCount: string;
  eventDate: string;
  eventLocation: string;
  modality: string;
  eventDescription: string;
}

export async function saveTrainingHostToAirtable(data: TrainingHostPayload): Promise<void> {
  if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) {
    console.warn('[leadService] Airtable credentials missing — skipping training host save.');
    return;
  }

  const tableName = import.meta.env.VITE_AIRTABLE_TRAINING_TABLE || 'tbl8uc3LJE66EJM15';
  const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(tableName)}`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${AIRTABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fields: {
          'Organización': data.orgName,
          'Dirección': data.address,
          'Colonia': data.neighborhood,
          'Ciudad': data.city,
          'Estado': data.state,
          'Nombre Contacto': data.fullName,
          'Cargo': data.role,
          'Correo': data.email,
          'Nombre Evento': data.eventName,
          'Tipo Evento': data.eventType,
          'Organizaciones Estimadas': data.orgsCount,
          'Fecha Tentativa': data.eventDate,
          'Sede Propuesta': data.eventLocation,
          'Modalidad': data.modality,
          'Descripción / Temas': data.eventDescription,
          'Fecha de Registro': new Date().toISOString().split('T')[0],
        },
      }),
    });

    if (!response.ok) {
      console.warn('[leadService] Airtable Capacitacion save failed:', await response.text());
    }
  } catch (err) {
    console.warn('[leadService] Error saving to Capacitacion in Airtable:', err);
  }
}

export async function registerTrainingHost(data: TrainingHostPayload): Promise<void> {
  // Only save to Airtable (no email required)
  await saveTrainingHostToAirtable(data);
  markRegistered(data.fullName, data.email, data.role, data.orgName);
}

// ─── Congreso 2027 ───────────────────────────────────────────────────────────
export interface CongressPayload {
  orgName: string;
  orgCause: string;
  desiredTopic: string;
  fullName: string;
  role: string;
  email: string;
  whatsapp: string;
}

export async function saveCongressToAirtable(data: CongressPayload): Promise<void> {
  if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) {
    console.warn('[leadService] Airtable credentials missing — skipping congress save.');
    return;
  }

  const tableName = import.meta.env.VITE_AIRTABLE_CONGRESS_TABLE || 'tblObxPEx5AGO5WLi';
  const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(tableName)}`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${AIRTABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fields: {
          'Organización': data.orgName,
          'Causa': data.orgCause,
          'Tema o Herramienta de Interés': data.desiredTopic,
          'Nombre Completo': data.fullName,
          'Cargo': data.role,
          'Correo': data.email,
          'WhatsApp': data.whatsapp,
          'Fecha de Registro': new Date().toISOString().split('T')[0],
        },
      }),
    });

    if (!response.ok) {
      console.warn('[leadService] Airtable Congreso save failed:', await response.text());
    }
  } catch (err) {
    console.warn('[leadService] Error saving to Congreso in Airtable:', err);
  }
}

export async function registerCongress(data: CongressPayload): Promise<void> {
  // Only save to Airtable (no email required)
  await saveCongressToAirtable(data);
  markRegistered(data.fullName, data.email, data.role, data.orgName);
}





