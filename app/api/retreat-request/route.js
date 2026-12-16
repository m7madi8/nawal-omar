import { supabaseInsert, SUPABASE_TABLE_RETREAT_REQUESTS } from '@/lib/commerce/supabase';
import { assertRetreatRequestSourceOpen } from '@/lib/commerce/retreat-request-guard';

function requiredString(value, field) {
  const text = String(value || '').trim();
  if (!text) {
    const error = new Error(`Missing ${field}`);
    error.code = 'INVALID_REQUEST';
    throw error;
  }
  return text;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 });
  }

  try {
    assertRetreatRequestSourceOpen(body?.source);

    const now = new Date().toISOString();
    const retreatDate = String(body.retreatDate || body.retreat_date || '').trim();
    const row = {
      id: requiredString(body.id, 'id'),
      source: requiredString(body.source, 'source'),
      retreatType: String(body.retreatType || ''),
      submittedAt: body.submittedAt || now,
      createdAt: body.createdAt || now,
      fullName: requiredString(body.fullName, 'fullName'),
      phone: requiredString(body.phone, 'phone'),
      age: String(body.age || ''),
      city: String(body.city || ''),
      reason: String(body.reason || ''),
      expectation: String(body.expectation || ''),
      yogaExperience: String(body.yogaExperience || ''),
      healthStatus: String(body.healthStatus || ''),
      healthDetails: String(body.healthDetails || ''),
      activities: Array.isArray(body.activities) ? body.activities : [],
      freeNote: String(body.freeNote || ''),
      status: String(body.status || 'pending'),
    };
    if (retreatDate) {
      row.retreat_date = retreatDate;
    }

    if (body.bookingStatus) {
      let note = {};
      try {
        note = row.freeNote ? JSON.parse(row.freeNote) : {};
      } catch {
        note = { message: row.freeNote };
      }
      note.bookingStatus = String(body.bookingStatus);
      note.bookingSource = 'manual';
      if (body.bookingReference) note.bookingReference = String(body.bookingReference);
      row.freeNote = JSON.stringify(note);
    }

    const inserted = await supabaseInsert(SUPABASE_TABLE_RETREAT_REQUESTS, row);
    return Response.json({ ok: true, id: inserted?.id || row.id });
  } catch (error) {
    const code = error.code || 'SUBMIT_FAILED';
    const status =
      code === 'INVALID_REQUEST'
        ? 400
        : code === 'BOOKING_CLOSED' || code === 'SOLD_OUT'
          ? 409
          : code === 'COMMERCE_DB_SCHEMA' || code === 'COMMERCE_DB_NOT_READY'
            ? 503
            : 500;
    return Response.json(
      { error: error.message || 'Could not save registration', code },
      { status },
    );
  }
}
