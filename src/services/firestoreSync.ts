import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  CURATED_VOLUNTEER_PROFILES,
  MEDIA_ASSETS,
  SEED_EVENTS,
  SEED_GROWTH_UPDATES,
  SEED_PARTICIPANTS,
  SEED_PLANTS,
  SEED_PLANT_RECORDS,
  VOLUNTEER_FORM_URL,
} from '../data/seedData';
import type {
  CardTemplateId,
  EnrichedPlantJourney,
  EventItem,
  EventStatus,
  GrowthUpdate,
  PlantSpecies,
} from '../types/plantJourney';

export interface FormSubmissionRow {
  queueId: string;
  submittedAt: string;
  fullName: string;
  studyProgram?: string;
  plantName: string;
  eventName: string;
  location: string;
  photoUrl: string;
  personalMessage: string;
  fingerprint: string;
}

export interface IntegrationSettings {
  sheetUrl: string;
  defaultPlantId: string;
  defaultEventId: string;
  defaultPlantingDate: string;
  defaultLocation: string;
  defaultTemplateId: CardTemplateId;
  autoSyncEnabled: boolean;
  lastSyncedAt: string;
}

export interface RawPlantJourneyDoc {
  plantIdCode: string;
  participantCode: string;
  fullName: string;
  studyProgram?: string;
  plantId: string;
  eventId: string;
  plantingDate: string;
  location: string;
  cardFrontPhoto: string;
  plantPhoto: string;
  participantPlantPhoto: string;
  personalMessage: string;
  beginningTitle: string;
  beginningDescription: string;
  templateId: CardTemplateId;
  status: 'Published' | 'Draft';
  sourceFingerprint: string;
  createdAt: Timestamp | string;
  updatedAt: Timestamp | string;
}

function timestampToIso(val: Timestamp | string | undefined): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  if (typeof val.toDate === 'function') {
    return val.toDate().toISOString();
  }
  return new Date().toISOString();
}

const IGNORED_FINGERPRINTS_STORAGE_KEY = 'asb_ignored_form_fingerprints_v1';

export function normalizeParticipantNameKey(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function normalizeStudyProgram(
  rawProdi: string,
  fullName?: string,
  plantIdCode?: string
): string {
  const trimmed = rawProdi.trim();
  const lowProdi = trimmed.toLowerCase();
  if (!trimmed || lowProdi === 'bukti ada') return '';

  const lowName = fullName ? normalizeParticipantNameKey(fullName) : '';
  if (
    plantIdCode === 'SB26-0024' ||
    (lowName.includes('elvira') && lowProdi === 'sanitasi lingkungan')
  ) {
    return 'Kesehatan Lingkungan';
  }

  if (
    plantIdCode === 'SB26-0043' ||
    lowName.includes('melqior') ||
    /^s1[\s-]+ilmu kesehatan/i.test(trimmed)
  ) {
    return 'Ilmu Kesehatan Masyarakat';
  }

  return trimmed.replace(/^s1[\s-]+/i, '').trim();
}

export function getIgnoredFingerprints(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(IGNORED_FINGERPRINTS_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? new Set(parsed.filter((item): item is string => typeof item === 'string'))
      : new Set();
  } catch {
    return new Set();
  }
}

export function addIgnoredFingerprints(fps: string[]): void {
  if (typeof window === 'undefined') return;
  const clean = fps.map((fp) => fp.trim()).filter(Boolean);
  if (clean.length === 0) return;
  try {
    const current = getIgnoredFingerprints();
    for (const fp of clean) current.add(fp);
    window.localStorage.setItem(
      IGNORED_FINGERPRINTS_STORAGE_KEY,
      JSON.stringify(Array.from(current))
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function removeIgnoredFingerprints(fps: string[]): void {
  if (typeof window === 'undefined') return;
  const toRemove = new Set(fps.map((fp) => fp.trim()).filter(Boolean));
  if (toRemove.size === 0) return;
  try {
    const current = getIgnoredFingerprints();
    let changed = false;
    for (const fp of toRemove) {
      if (current.delete(fp)) changed = true;
    }
    if (changed) {
      window.localStorage.setItem(
        IGNORED_FINGERPRINTS_STORAGE_KEY,
        JSON.stringify(Array.from(current))
      );
    }
  } catch {
    // Ignore storage errors
  }
}

export function getNextPlantIdCodeFromExisting(
  journeys: EnrichedPlantJourney[]
): string {
  let maxNum = 0;
  for (const item of journeys) {
    const match = item.record.plantIdCode.match(/SB26-(\d+)/i);
    if (match) {
      const n = parseInt(match[1], 10);
      if (n > maxNum) maxNum = n;
    }
  }
  return `SB26-${String(maxNum + 1).padStart(4, '0')}`;
}

export function enrichJourneyDoc(
  docData: RawPlantJourneyDoc,
  plants: PlantSpecies[],
  events: EventItem[],
  growthUpdates: GrowthUpdate[]
): EnrichedPlantJourney | null {
  const plant =
    plants.find((p) => p.id === docData.plantId) || plants[0];
  const event =
    events.find((e) => e.id === docData.eventId) || events[0];
  if (!plant || !event) return null;

  const createdIso = timestampToIso(docData.createdAt);

  return {
    record: {
      id: `rec-${docData.plantIdCode.toLowerCase()}`,
      participantId: `part-${docData.plantIdCode.toLowerCase()}`,
      plantId: docData.plantId,
      plantIdCode: docData.plantIdCode,
      plantingDate: docData.plantingDate,
      location: docData.location,
      cardFrontPhoto: docData.cardFrontPhoto || '',
      plantPhoto: docData.plantPhoto || '',
      participantPlantPhoto: docData.participantPlantPhoto || '',
      beginningTitle: docData.beginningTitle,
      beginningDescription: docData.beginningDescription,
      templateId: docData.templateId,
      status: docData.status,
      createdAt: createdIso,
    },
    participant: {
      id: `part-${docData.plantIdCode.toLowerCase()}`,
      participantCode: docData.participantCode,
      fullName: docData.fullName,
      studyProgram: docData.studyProgram || '',
      photo: docData.cardFrontPhoto || '',
      eventId: docData.eventId,
      personalMessage: docData.personalMessage || '',
      createdAt: createdIso,
    },
    plant,
    event,
    growthUpdates: [...growthUpdates].sort((a, b) =>
      a.updateDate.localeCompare(b.updateDate)
    ),
  };
}

export async function fetchJourneyByCodeFromFirestore(
  plantIdCode: string,
  plants: PlantSpecies[],
  events: EventItem[]
): Promise<EnrichedPlantJourney | null> {
  const code = plantIdCode.trim().toUpperCase();
  if (!/^[A-Z0-9_-]{3,24}$/.test(code)) return null;

  try {
    const snap = await getDoc(doc(db, 'plantJourneys', code));
    if (!snap.exists()) return null;
    const data = snap.data() as RawPlantJourneyDoc;
    return enrichJourneyDoc(data, plants, events, []);
  } catch (error) {
    const codeStr =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: unknown }).code || '')
        : '';
    // Non-existent or non-published docs return permission-denied under allow get rules
    if (codeStr === 'permission-denied' || codeStr === 'not-found') {
      return null;
    }
    handleFirestoreError(error, OperationType.GET, `plantJourneys/${code}`);
  }
}

export function subscribeJourneyByCodeFromFirestore(
  plantIdCode: string,
  plants: PlantSpecies[],
  events: EventItem[],
  onResult: (journey: EnrichedPlantJourney | null) => void
): () => void {
  const code = plantIdCode.trim().toUpperCase();
  if (!/^[A-Z0-9_-]{3,24}$/.test(code)) {
    onResult(null);
    return () => {};
  }

  const ref = doc(db, 'plantJourneys', code);
  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        onResult(null);
        return;
      }
      const data = snap.data() as RawPlantJourneyDoc;
      onResult(enrichJourneyDoc(data, plants, events, []));
    },
    (error) => {
      const codeStr =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code || '')
          : '';
      if (codeStr === 'permission-denied' || codeStr === 'not-found') {
        onResult(null);
        return;
      }
      handleFirestoreError(error, OperationType.GET, `plantJourneys/${code}`);
    }
  );
}

function serializePlantSpeciesDoc(plant: PlantSpecies): Record<string, unknown> {
  const payload: Record<string, unknown> = {
    id: plant.id,
    plantCode: plant.plantCode,
    plantName: plant.plantName,
    scientificName: plant.scientificName,
    category: plant.category,
    mainImage: plant.mainImage,
    overview: plant.overview,
    characteristics: plant.characteristics,
    benefits: plant.benefits,
    careGuide: plant.careGuide,
    createdAt: plant.createdAt,
  };
  if (plant.localNames) payload.localNames = plant.localNames;
  if (plant.taxonomy) payload.taxonomy = plant.taxonomy;
  if (plant.conservationStatus)
    payload.conservationStatus = plant.conservationStatus;
  if (plant.cultivationNote) payload.cultivationNote = plant.cultivationNote;
  if (plant.coordinatorNote) payload.coordinatorNote = plant.coordinatorNote;
  if (plant.galleryImages && plant.galleryImages.length > 0) {
    payload.galleryImages = plant.galleryImages;
  }
  if (plant.photoAttribution) payload.photoAttribution = plant.photoAttribution;
  if (plant.referenceUrls && plant.referenceUrls.length > 0) {
    payload.referenceUrls = plant.referenceUrls;
  }
  return payload;
}

export async function seedInitialCatalogAndSamples(): Promise<void> {
  // 1. Sync & migrate the 8 official Aksi Tanam plant species, removing deprecated Ketapang
  let currentPlantPath = 'plants';
  try {
    const plantsSnap = await getDocs(collection(db, 'plants'));
    const existingMap = new Map<string, PlantSpecies>();
    for (const d of plantsSnap.docs) {
      existingMap.set(d.id, d.data() as PlantSpecies);
    }

    if (existingMap.has('plant-ketapang')) {
      currentPlantPath = 'plants/plant-ketapang';
      await deleteDoc(doc(db, 'plants', 'plant-ketapang'));
    }

    for (const plant of SEED_PLANTS) {
      const prev = existingMap.get(plant.id);
      const needsUpsert =
        !prev ||
        prev.plantCode !== plant.plantCode ||
        prev.plantName !== plant.plantName ||
        prev.mainImage !== plant.mainImage ||
        !prev.taxonomy ||
        !prev.photoAttribution;
      if (needsUpsert) {
        currentPlantPath = `plants/${plant.id}`;
        const preservedCreatedAt =
          prev && typeof prev.createdAt === 'string' && prev.createdAt.length <= 60
            ? prev.createdAt
            : plant.createdAt;
        await setDoc(
          doc(db, 'plants', plant.id),
          serializePlantSpeciesDoc({ ...plant, createdAt: preservedCreatedAt })
        );
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, currentPlantPath);
  }

  // 2. Seed events if empty, or migrate legacy default seed counts (250/85, 300/110)
  let currentEventPath = 'events';
  try {
    const eventsSnap = await getDocs(collection(db, 'events'));
    const existingEventsMap = new Map<string, EventItem>();
    for (const d of eventsSnap.docs) {
      existingEventsMap.set(d.id, d.data() as EventItem);
    }

    if (eventsSnap.empty) {
      for (const evt of SEED_EVENTS) {
        currentEventPath = `events/${evt.id}`;
        await setDoc(doc(db, 'events', evt.id), {
          id: evt.id,
          slug: evt.slug,
          eventName: evt.eventName,
          eventDate: evt.eventDate,
          eventLocation: evt.eventLocation,
          description: evt.description,
          fullStory: evt.fullStory,
          coverImage: evt.coverImage,
          registrationUrl: evt.registrationUrl,
          status: evt.status,
          treesPlantedTarget: evt.treesPlantedTarget,
          volunteerCount: evt.volunteerCount,
          createdAt: evt.createdAt,
        });
      }
    } else {
      for (const evt of SEED_EVENTS) {
        const prev = existingEventsMap.get(evt.id);
        if (!prev) continue;
        const hasLegacyNumbers =
          prev.treesPlantedTarget === 250 ||
          prev.treesPlantedTarget === 300 ||
          prev.volunteerCount === 85 ||
          prev.volunteerCount === 110 ||
          prev.volunteerCount === 35 ||
          prev.volunteerCount === 37 ||
          prev.description.includes('relawan') ||
          prev.fullStory.includes('relawan') ||
          prev.fullStory.includes('37 volunteer');
        if (hasLegacyNumbers) {
          currentEventPath = `events/${evt.id}`;
          const preservedCreatedAt =
            typeof prev.createdAt === 'string' && prev.createdAt.length <= 60
              ? prev.createdAt
              : evt.createdAt;
          await setDoc(doc(db, 'events', evt.id), {
            id: evt.id,
            slug: prev.slug.slice(0, 120),
            eventName: prev.eventName.slice(0, 160),
            eventDate: prev.eventDate.slice(0, 60),
            eventLocation: prev.eventLocation.slice(0, 200),
            description: evt.description.slice(0, 600),
            fullStory: evt.fullStory.slice(0, 1600),
            coverImage: prev.coverImage.slice(0, 220000),
            registrationUrl: prev.registrationUrl.slice(0, 400),
            status: prev.status,
            treesPlantedTarget: evt.treesPlantedTarget,
            volunteerCount: evt.volunteerCount,
            createdAt: preservedCreatedAt,
          });
        }
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, currentEventPath);
  }

  // 3. Seed sample plant journeys if empty (must run AFTER plants & events exist),
  //    or migrate legacy 'plant-ketapang' records cleanly to 'plant-mahoni'
  try {
    const journeysSnap = await getDocs(collection(db, 'plantJourneys'));
    if (journeysSnap.empty) {
      for (const rec of SEED_PLANT_RECORDS) {
        const participant = SEED_PARTICIPANTS.find(
          (p) => p.id === rec.participantId
        );
        if (!participant) continue;

        await setDoc(doc(db, 'plantJourneys', rec.plantIdCode), {
          plantIdCode: rec.plantIdCode,
          participantCode: participant.participantCode,
          fullName: participant.fullName,
          studyProgram: participant.studyProgram || '',
          plantId: rec.plantId,
          eventId: participant.eventId,
          plantingDate: rec.plantingDate,
          location: rec.location,
          cardFrontPhoto: rec.cardFrontPhoto || '',
          plantPhoto: rec.plantPhoto || '',
          participantPlantPhoto: rec.participantPlantPhoto || '',
          personalMessage: participant.personalMessage || '',
          beginningTitle: rec.beginningTitle,
          beginningDescription: rec.beginningDescription,
          templateId: rec.templateId,
          status: rec.status,
          sourceFingerprint: `seed-${rec.plantIdCode}`,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        const matchingUpdates = SEED_GROWTH_UPDATES.filter(
          (u) => u.plantRecordId === rec.id
        );
        for (const upd of matchingUpdates) {
          await setDoc(
            doc(db, 'plantJourneys', rec.plantIdCode, 'growthUpdates', upd.id),
            {
              id: upd.id,
              plantRecordCode: rec.plantIdCode,
              dayLabel: upd.dayLabel,
              updateDate: upd.updateDate,
              photo: upd.photo,
              title: upd.title,
              description: upd.description,
              status: 'Published',
              authorUid: 'seed-admin',
              createdAt: serverTimestamp(),
            }
          );
        }
      }
    } else {
      for (const jDoc of journeysSnap.docs) {
        const data = jDoc.data() as RawPlantJourneyDoc;
        const lowName = normalizeParticipantNameKey(data.fullName || '');
        if (
          lowName === 'satria raziq hamizan' ||
          lowName === 'nadia putri lestari'
        ) {
          await deleteJourneyInFirestore(
            data.plantIdCode || jDoc.id,
            data.sourceFingerprint
          );
          continue;
        }
        if (data.plantId === 'plant-ketapang') {
          await updateDoc(jDoc.ref, {
            plantId: SEED_PLANTS[1]?.id || SEED_PLANTS[0].id,
            updatedAt: serverTimestamp(),
          });
        }
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'plantJourneys');
  }
}

export async function createJourneyInFirestore(input: {
  plantIdCode: string;
  fullName: string;
  studyProgram?: string;
  plantId: string;
  eventId: string;
  plantingDate: string;
  location: string;
  templateId: CardTemplateId;
  cardFrontPhoto?: string;
  personalMessage?: string;
  sourceFingerprint?: string;
}): Promise<void> {
  const code = input.plantIdCode.trim().toUpperCase();
  const path = `plantJourneys/${code}`;
  try {
    await setDoc(doc(db, 'plantJourneys', code), {
      plantIdCode: code,
      participantCode: `PT-${code.slice(-4)}`,
      fullName: input.fullName.trim().slice(0, 120),
      studyProgram: (input.studyProgram || '').trim().slice(0, 120),
      plantId: input.plantId,
      eventId: input.eventId,
      plantingDate: (input.plantingDate.trim() || '14 Desember 2026').slice(0, 60),
      location: (
        input.location.trim() || 'Lokasi Penanaman Aksi Sobat Bumi'
      ).slice(0, 200),
      cardFrontPhoto: (input.cardFrontPhoto || '').slice(0, 220000),
      // Keep Day-H upload slots completely empty so participants aren't confused
      plantPhoto: '',
      participantPlantPhoto: '',
      personalMessage: (input.personalMessage || '').trim().slice(0, 600),
      beginningTitle: 'Semua Berawal dari Satu Benih.',
      beginningDescription:
        'Halaman perjalanan tanaman dan QR Code sudah aktif. Bagian foto Hari H masih kosong agar peserta atau admin dapat mengunggah dokumentasi langsung saat penanaman.',
      templateId: input.templateId,
      status: 'Published',
      sourceFingerprint: (input.sourceFingerprint || `manual-${code}`).slice(0, 160),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export interface ExistingFingerprintEntry {
  plantIdCode: string;
  cardFrontPhoto: string;
  studyProgram: string;
}

export async function importFormRowsToFirestore(
  rows: FormSubmissionRow[],
  defaults: {
    defaultPlantId: string;
    eventId: string;
    plantingDate: string;
    location: string;
    templateId: CardTemplateId;
  },
  existingFingerprints: Set<string>,
  existingJourneys: EnrichedPlantJourney[],
  plants: PlantSpecies[],
  events: EventItem[],
  options?: {
    existingByFingerprint?: Map<string, ExistingFingerprintEntry>;
    refreshSheetPhotos?: boolean;
  }
): Promise<{
  createdCodes: string[];
  updatedCodes: string[];
  skippedCount: number;
}> {
  let maxCounter = 0;
  for (const item of existingJourneys) {
    const match = item.record.plantIdCode.match(/SB26-(\d+)/i);
    if (match) {
      const n = parseInt(match[1], 10);
      if (n > maxCounter) maxCounter = n;
    }
  }

  const createdCodes: string[] = [];
  const updatedCodes: string[] = [];
  let skippedCount = 0;
  const existingByFp = options?.existingByFingerprint;
  const ignoredFingerprints = getIgnoredFingerprints();

  const existingByName = new Map<string, ExistingFingerprintEntry>();
  for (const item of existingJourneys) {
    const key = normalizeParticipantNameKey(item.participant.fullName);
    if (!key || existingByName.has(key)) continue;
    existingByName.set(key, {
      plantIdCode: item.record.plantIdCode,
      cardFrontPhoto: item.record.cardFrontPhoto || '',
      studyProgram: item.participant.studyProgram || '',
    });
  }
  const seenNamesInBatch = new Set<string>();

  for (const row of rows) {
    const nameClean = row.fullName.trim();
    if (!nameClean) continue;
    const nameKey = normalizeParticipantNameKey(nameClean);

    if (ignoredFingerprints.has(row.fingerprint)) {
      skippedCount += 1;
      continue;
    }

    const existing =
      (existingFingerprints.has(row.fingerprint)
        ? existingByFp?.get(row.fingerprint)
        : undefined) || existingByName.get(nameKey);

    if (existingFingerprints.has(row.fingerprint) || existing) {
      if (existing) {
        const isProtectedPhoto =
          existing.cardFrontPhoto.startsWith('data:image/') ||
          existing.cardFrontPhoto.startsWith('/assets/');
        const incomingPhoto = row.photoUrl.trim();
        const shouldUpdatePhoto =
          !isProtectedPhoto &&
          Boolean(incomingPhoto) &&
          incomingPhoto !== existing.cardFrontPhoto;
        const incomingProdi = normalizeStudyProgram(
          row.studyProgram || '',
          nameClean,
          existing.plantIdCode
        );
        const existingProdiLow = existing.studyProgram.trim().toLowerCase();
        const isExistingElviraLegacy =
          (existing.plantIdCode === 'SB26-0024' ||
            nameKey.includes('elvira')) &&
          existingProdiLow === 'sanitasi lingkungan';
        const isExistingMelqiorLegacy =
          existing.plantIdCode === 'SB26-0043' ||
          nameKey.includes('melqior') ||
          /^s1[\s-]+ilmu kesehatan/i.test(existing.studyProgram.trim());
        const shouldUpdateProdi =
          Boolean(incomingProdi) &&
          (!existingProdiLow ||
            existingProdiLow === 'bukti ada' ||
            isExistingElviraLegacy ||
            isExistingMelqiorLegacy) &&
          incomingProdi !== existing.studyProgram.trim();

        if (shouldUpdatePhoto || shouldUpdateProdi) {
          const patch: Record<string, unknown> = {
            updatedAt: serverTimestamp(),
          };
          if (shouldUpdatePhoto) {
            patch.cardFrontPhoto = incomingPhoto.slice(0, 220000);
          }
          if (shouldUpdateProdi) {
            patch.studyProgram = incomingProdi.slice(0, 120);
          }
          try {
            await updateDoc(
              doc(db, 'plantJourneys', existing.plantIdCode),
              patch
            );
            updatedCodes.push(existing.plantIdCode);
            if (shouldUpdatePhoto) existing.cardFrontPhoto = incomingPhoto;
            if (shouldUpdateProdi) existing.studyProgram = incomingProdi;
          } catch (error) {
            handleFirestoreError(
              error,
              OperationType.UPDATE,
              `plantJourneys/${existing.plantIdCode}`
            );
          }
          seenNamesInBatch.add(nameKey);
          continue;
        }
      }
      seenNamesInBatch.add(nameKey);
      skippedCount += 1;
      continue;
    }

    if (seenNamesInBatch.has(nameKey)) {
      skippedCount += 1;
      continue;
    }

    // Do not auto-import Google Sheet rows that do not have a photo
    if (row.queueId.startsWith('sheet-row-') && !row.photoUrl.trim()) {
      skippedCount += 1;
      continue;
    }

    maxCounter += 1;
    const code = `SB26-${String(maxCounter).padStart(4, '0')}`;

    const rawPlantQuery = row.plantName.toLowerCase().trim();
    const normalizedPlantQuery = rawPlantQuery
      .replace(/alpukat/g, 'alpokat')
      .replace(/kelor/g, 'kelor');
    const matchedPlant =
      plants.find((pl) => {
        if (!normalizedPlantQuery) return false;
        const baseName = pl.plantName.toLowerCase().replace(/\s*\(.*?\)/g, '').trim();
        return (
          normalizedPlantQuery.includes(baseName) ||
          normalizedPlantQuery.includes(pl.plantName.toLowerCase()) ||
          normalizedPlantQuery === pl.plantCode.toLowerCase() ||
          normalizedPlantQuery.includes(pl.scientificName.toLowerCase())
        );
      })?.id || defaults.defaultPlantId;

    const matchedEvent =
      events.find(
        (ev) =>
          row.eventName &&
          ev.eventName.toLowerCase().includes(row.eventName.toLowerCase())
      )?.id || defaults.eventId;

    const cleanProdi = normalizeStudyProgram(
      row.studyProgram || '',
      nameClean,
      code
    );

    await createJourneyInFirestore({
      plantIdCode: code,
      fullName: nameClean,
      studyProgram: cleanProdi,
      plantId: matchedPlant,
      eventId: matchedEvent,
      plantingDate: defaults.plantingDate,
      location: row.location || defaults.location,
      templateId: defaults.templateId,
      cardFrontPhoto: row.photoUrl || '',
      personalMessage: row.personalMessage || '',
      sourceFingerprint: row.fingerprint,
    });

    existingFingerprints.add(row.fingerprint);
    seenNamesInBatch.add(nameKey);
    existingByName.set(nameKey, {
      plantIdCode: code,
      cardFrontPhoto: row.photoUrl || '',
      studyProgram: cleanProdi,
    });
    createdCodes.push(code);
  }

  return { createdCodes, updatedCodes, skippedCount };
}

export async function updateJourneyPhotoInFirestore(
  plantIdCode: string,
  slot: 'participantPlantPhoto' | 'plantPhoto' | 'cardFrontPhoto',
  dataUrl: string
): Promise<void> {
  const code = plantIdCode.trim().toUpperCase();
  const path = `plantJourneys/${code}`;
  try {
    await updateDoc(doc(db, 'plantJourneys', code), {
      [slot]: dataUrl.slice(0, 220000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateJourneyDetailsInFirestore(
  plantIdCode: string,
  updates: {
    fullName?: string;
    studyProgram?: string;
    plantId?: string;
    eventId?: string;
    plantingDate?: string;
    location?: string;
    templateId?: CardTemplateId;
    personalMessage?: string;
  }
): Promise<void> {
  const code = plantIdCode.trim().toUpperCase();
  const path = `plantJourneys/${code}`;
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (updates.fullName !== undefined)
    payload.fullName = updates.fullName.trim().slice(0, 120);
  if (updates.studyProgram !== undefined)
    payload.studyProgram = updates.studyProgram.trim().slice(0, 120);
  if (updates.plantId !== undefined) payload.plantId = updates.plantId;
  if (updates.eventId !== undefined) payload.eventId = updates.eventId;
  if (updates.plantingDate !== undefined)
    payload.plantingDate = updates.plantingDate.trim().slice(0, 60);
  if (updates.location !== undefined)
    payload.location = updates.location.trim().slice(0, 200);
  if (updates.templateId !== undefined)
    payload.templateId = updates.templateId;
  if (updates.personalMessage !== undefined)
    payload.personalMessage = updates.personalMessage.trim().slice(0, 600);

  try {
    await updateDoc(doc(db, 'plantJourneys', code), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteJourneyInFirestore(
  plantIdCode: string,
  knownFingerprint?: string
): Promise<void> {
  const code = plantIdCode.trim().toUpperCase();
  const path = `plantJourneys/${code}`;
  try {
    if (knownFingerprint) {
      addIgnoredFingerprints([knownFingerprint]);
    } else {
      const existingSnap = await getDoc(doc(db, 'plantJourneys', code));
      if (existingSnap.exists()) {
        const data = existingSnap.data() as Partial<RawPlantJourneyDoc>;
        if (data.sourceFingerprint) {
          addIgnoredFingerprints([data.sourceFingerprint]);
        }
      }
    }

    const subSnap = await getDocs(
      collection(db, 'plantJourneys', code, 'growthUpdates')
    );
    for (const subDoc of subSnap.docs) {
      await deleteDoc(subDoc.ref);
    }
    await deleteDoc(doc(db, 'plantJourneys', code));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export interface JourneyCleanupCandidate {
  plantIdCode: string;
  fullName: string;
  studyProgram?: string;
  cardFrontPhoto?: string;
  plantPhoto?: string;
  participantPlantPhoto?: string;
  sourceFingerprint?: string;
}

export function analyzeDuplicateAndEmptyJourneys(
  docs: JourneyCleanupCandidate[],
  options?: { includeAllWithoutCardPhoto?: boolean }
): {
  duplicateCodes: string[];
  emptyPhotoCodes: string[];
  toDelete: Array<{
    plantIdCode: string;
    sourceFingerprint: string;
    reason: 'duplicate' | 'empty-photo';
  }>;
} {
  const groups = new Map<string, JourneyCleanupCandidate[]>();
  for (const item of docs) {
    const key = normalizeParticipantNameKey(item.fullName || '');
    if (!key) continue;
    const list = groups.get(key) || [];
    list.push(item);
    groups.set(key, list);
  }

  const scoreCandidate = (c: JourneyCleanupCandidate): number => {
    let score = 0;
    if (c.cardFrontPhoto?.trim()) score += 100;
    if (c.cardFrontPhoto?.trim().startsWith('/assets/')) score += 50;
    if (c.participantPlantPhoto?.trim()) score += 20;
    if (c.plantPhoto?.trim()) score += 10;
    const prodi = (c.studyProgram || '').trim().toLowerCase();
    if (prodi && prodi !== 'bukti ada') score += 5;
    return score;
  };

  const duplicateCodes: string[] = [];
  const emptyPhotoCodes: string[] = [];
  const toDelete: Array<{
    plantIdCode: string;
    sourceFingerprint: string;
    reason: 'duplicate' | 'empty-photo';
  }> = [];

  for (const list of groups.values()) {
    const sorted = [...list].sort((a, b) => {
      const diff = scoreCandidate(b) - scoreCandidate(a);
      if (diff !== 0) return diff;
      return a.plantIdCode.localeCompare(b.plantIdCode);
    });

    const keeper = sorted[0];
    for (const extra of sorted.slice(1)) {
      duplicateCodes.push(extra.plantIdCode);
      toDelete.push({
        plantIdCode: extra.plantIdCode,
        sourceFingerprint: extra.sourceFingerprint || '',
        reason: 'duplicate',
      });
    }

    const fp = keeper.sourceFingerprint || '';
    const hasCardPhoto = Boolean(keeper.cardFrontPhoto?.trim());
    const hasDayHPhoto = Boolean(
      keeper.participantPlantPhoto?.trim() || keeper.plantPhoto?.trim()
    );
    const isSeed = fp.startsWith('seed-');
    const isManual = fp.startsWith('manual-');

    const shouldDropEmpty = options?.includeAllWithoutCardPhoto
      ? !hasCardPhoto && !hasDayHPhoto && !isSeed
      : !hasCardPhoto && !hasDayHPhoto && !isSeed && !isManual;

    if (shouldDropEmpty) {
      emptyPhotoCodes.push(keeper.plantIdCode);
      toDelete.push({
        plantIdCode: keeper.plantIdCode,
        sourceFingerprint: fp,
        reason: 'empty-photo',
      });
    }
  }

  return { duplicateCodes, emptyPhotoCodes, toDelete };
}

export async function cleanupDuplicateAndEmptyJourneysInFirestore(
  docs: JourneyCleanupCandidate[],
  options?: { includeAllWithoutCardPhoto?: boolean }
): Promise<{
  deletedDuplicateCount: number;
  deletedEmptyPhotoCount: number;
  deletedCodes: string[];
}> {
  const analysis = analyzeDuplicateAndEmptyJourneys(docs, options);
  if (analysis.toDelete.length === 0) {
    return {
      deletedDuplicateCount: 0,
      deletedEmptyPhotoCount: 0,
      deletedCodes: [],
    };
  }

  addIgnoredFingerprints(
    analysis.toDelete.map((d) => d.sourceFingerprint).filter(Boolean)
  );

  const deletedCodes: string[] = [];
  for (const target of analysis.toDelete) {
    await deleteJourneyInFirestore(
      target.plantIdCode,
      target.sourceFingerprint || undefined
    );
    deletedCodes.push(target.plantIdCode);
  }

  return {
    deletedDuplicateCount: analysis.duplicateCodes.length,
    deletedEmptyPhotoCount: analysis.emptyPhotoCodes.length,
    deletedCodes,
  };
}

const REMOVED_LEGACY_PARTICIPANTS = new Set([
  'satria raziq hamizan',
  'nadia putri lestari',
]);

export async function reconcileCuratedVolunteersInFirestore(
  existingDocs: RawPlantJourneyDoc[],
  defaults: {
    defaultPlantId: string;
    defaultEventId: string;
    defaultPlantingDate?: string;
    defaultLocation?: string;
  }
): Promise<{
  deletedLegacyCount: number;
  upsertedNames: string[];
}> {
  let deletedLegacyCount = 0;
  const remainingDocs: RawPlantJourneyDoc[] = [];

  for (const d of existingDocs) {
    const key = normalizeParticipantNameKey(d.fullName || '');
    if (REMOVED_LEGACY_PARTICIPANTS.has(key)) {
      await deleteJourneyInFirestore(d.plantIdCode, d.sourceFingerprint);
      deletedLegacyCount += 1;
    } else {
      remainingDocs.push(d);
    }
  }

  let maxCounter = 0;
  for (const d of remainingDocs) {
    const match = (d.plantIdCode || '').match(/SB26-(\d+)/i);
    if (match) {
      const n = parseInt(match[1], 10);
      if (n > maxCounter) maxCounter = n;
    }
  }

  const upsertedNames: string[] = [];

  for (const profile of CURATED_VOLUNTEER_PROFILES) {
    const targetKey = normalizeParticipantNameKey(profile.fullName);
    const matching = remainingDocs.filter(
      (d) => normalizeParticipantNameKey(d.fullName || '') === targetKey
    );

    if (matching.length > 0) {
      // Update the primary matching record (lowest plantIdCode or existing asset photo)
      const primary = [...matching].sort((a, b) => {
        const aAsset = a.cardFrontPhoto?.startsWith('/assets/') ? 1 : 0;
        const bAsset = b.cardFrontPhoto?.startsWith('/assets/') ? 1 : 0;
        if (bAsset !== aAsset) return bAsset - aAsset;
        return a.plantIdCode.localeCompare(b.plantIdCode);
      })[0];

      if (primary.sourceFingerprint) {
        removeIgnoredFingerprints([primary.sourceFingerprint]);
      }

      const needsUpdate =
        primary.fullName !== profile.fullName ||
        (primary.studyProgram || '') !== profile.studyProgram ||
        (primary.cardFrontPhoto || '') !== profile.cardFrontPhoto ||
        (Boolean(profile.location) && primary.location !== profile.location);

      if (needsUpdate) {
        const patch: Record<string, unknown> = {
          fullName: profile.fullName.slice(0, 120),
          studyProgram: profile.studyProgram.slice(0, 120),
          cardFrontPhoto: profile.cardFrontPhoto.slice(0, 220000),
          updatedAt: serverTimestamp(),
        };
        if (profile.location) {
          patch.location = profile.location.slice(0, 200);
        }
        try {
          await updateDoc(doc(db, 'plantJourneys', primary.plantIdCode), patch);
          primary.fullName = profile.fullName;
          primary.studyProgram = profile.studyProgram;
          primary.cardFrontPhoto = profile.cardFrontPhoto;
          if (profile.location) primary.location = profile.location;
          upsertedNames.push(profile.fullName);
        } catch (error) {
          handleFirestoreError(
            error,
            OperationType.UPDATE,
            `plantJourneys/${primary.plantIdCode}`
          );
        }
      }
    } else {
      removeIgnoredFingerprints([profile.curatedFingerprint]);
      maxCounter += 1;
      const code = `SB26-${String(maxCounter).padStart(4, '0')}`;
      await createJourneyInFirestore({
        plantIdCode: code,
        fullName: profile.fullName,
        studyProgram: profile.studyProgram,
        plantId: defaults.defaultPlantId,
        eventId: defaults.defaultEventId,
        plantingDate: defaults.defaultPlantingDate || '14 Desember 2026',
        location:
          profile.location ||
          defaults.defaultLocation ||
          'Kawasan Hijau Universitas Jambi',
        templateId: 'forest',
        cardFrontPhoto: profile.cardFrontPhoto,
        sourceFingerprint: profile.curatedFingerprint,
      });
      upsertedNames.push(profile.fullName);
    }
  }

  // Normalize specific participant studyProgram corrections (Elvira & Melqior)
  for (const d of remainingDocs) {
    const key = normalizeParticipantNameKey(d.fullName || '');
    const currentProdi = (d.studyProgram || '').trim();
    const lowProdi = currentProdi.toLowerCase();

    let fixedProdi: string | null = null;
    if (
      (d.plantIdCode === 'SB26-0024' || key.includes('elvira')) &&
      lowProdi !== 'kesehatan lingkungan'
    ) {
      fixedProdi = 'Kesehatan Lingkungan';
    } else if (
      (d.plantIdCode === 'SB26-0043' ||
        key.includes('melqior') ||
        /^s1[\s-]+ilmu kesehatan/i.test(currentProdi)) &&
      currentProdi !== 'Ilmu Kesehatan Masyarakat'
    ) {
      fixedProdi = 'Ilmu Kesehatan Masyarakat';
    }

    if (fixedProdi) {
      try {
        await updateDoc(doc(db, 'plantJourneys', d.plantIdCode), {
          studyProgram: fixedProdi,
          updatedAt: serverTimestamp(),
        });
        d.studyProgram = fixedProdi;
        upsertedNames.push(d.fullName);
      } catch (error) {
        handleFirestoreError(
          error,
          OperationType.UPDATE,
          `plantJourneys/${d.plantIdCode}`
        );
      }
    }
  }

  return { deletedLegacyCount, upsertedNames };
}

export function findIdNumberingGaps(codes: string[]): {
  hasGaps: boolean;
  missingCodes: string[];
  sequentialMaxCode: string;
} {
  const nums = codes
    .map((c) => {
      const m = c.match(/SB26-(\d+)/i);
      return m ? parseInt(m[1], 10) : NaN;
    })
    .filter((n) => !Number.isNaN(n))
    .sort((a, b) => a - b);

  if (nums.length === 0) {
    return { hasGaps: false, missingCodes: [], sequentialMaxCode: 'SB26-0000' };
  }

  const maxNum = nums[nums.length - 1];
  const presentSet = new Set(nums);
  const missingCodes: string[] = [];

  for (let n = 1; n <= maxNum; n++) {
    if (!presentSet.has(n)) {
      missingCodes.push(`SB26-${String(n).padStart(4, '0')}`);
    }
  }

  return {
    hasGaps: missingCodes.length > 0,
    missingCodes,
    sequentialMaxCode: `SB26-${String(nums.length).padStart(4, '0')}`,
  };
}

export async function renumberJourneysSequentiallyInFirestore(
  existingDocs: RawPlantJourneyDoc[]
): Promise<{ movedCount: number; totalCount: number }> {
  if (existingDocs.length === 0) return { movedCount: 0, totalCount: 0 };

  const sorted = [...existingDocs].sort((a, b) =>
    a.plantIdCode.localeCompare(b.plantIdCode)
  );
  const occupied = new Set(sorted.map((d) => d.plantIdCode));

  interface MoveTask {
    docData: RawPlantJourneyDoc;
    fromCode: string;
    targetCode: string;
  }

  const pending: MoveTask[] = [];
  sorted.forEach((d, idx) => {
    const targetCode = `SB26-${String(idx + 1).padStart(4, '0')}`;
    if (d.plantIdCode !== targetCode) {
      pending.push({
        docData: { ...d },
        fromCode: d.plantIdCode,
        targetCode,
      });
    }
  });

  if (pending.length === 0) {
    return { movedCount: 0, totalCount: sorted.length };
  }

  const moveDoc = async (
    docData: RawPlantJourneyDoc,
    fromCode: string,
    toCode: string
  ) => {
    const subSnap = await getDocs(
      collection(db, 'plantJourneys', fromCode, 'growthUpdates')
    );

    const safePlantId =
      docData.plantId === 'plant-ketapang'
        ? SEED_PLANTS[1]?.id || SEED_PLANTS[0].id
        : docData.plantId;

    await setDoc(doc(db, 'plantJourneys', toCode), {
      plantIdCode: toCode,
      participantCode: `PT-${toCode.slice(-4)}`,
      fullName: (docData.fullName || '').slice(0, 120),
      studyProgram: (docData.studyProgram || '').slice(0, 120),
      plantId: safePlantId,
      eventId: docData.eventId,
      plantingDate: (docData.plantingDate || '14 Desember 2026').slice(0, 60),
      location: (
        docData.location || 'Kawasan Hijau Universitas Jambi'
      ).slice(0, 200),
      cardFrontPhoto: (docData.cardFrontPhoto || '').slice(0, 220000),
      plantPhoto: (docData.plantPhoto || '').slice(0, 220000),
      participantPlantPhoto: (docData.participantPlantPhoto || '').slice(
        0,
        220000
      ),
      personalMessage: (docData.personalMessage || '').slice(0, 600),
      beginningTitle: (
        docData.beginningTitle || 'Semua Berawal dari Satu Benih.'
      ).slice(0, 140),
      beginningDescription: (
        docData.beginningDescription ||
        'Halaman perjalanan tanaman dan QR Code sudah aktif.'
      ).slice(0, 600),
      templateId: docData.templateId || 'forest',
      status: docData.status || 'Published',
      sourceFingerprint: (docData.sourceFingerprint || `re-${toCode}`).slice(
        0,
        160
      ),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    for (const subDoc of subSnap.docs) {
      const subData = subDoc.data();
      await setDoc(
        doc(db, 'plantJourneys', toCode, 'growthUpdates', subDoc.id),
        {
          ...subData,
          plantRecordCode: toCode,
          createdAt: serverTimestamp(),
        }
      );
      await deleteDoc(subDoc.ref);
    }

    await deleteDoc(doc(db, 'plantJourneys', fromCode));
    occupied.delete(fromCode);
    occupied.add(toCode);
  };

  let movedCount = 0;
  let tempCounter = 0;

  while (pending.length > 0) {
    const freeIdx = pending.findIndex((t) => !occupied.has(t.targetCode));
    if (freeIdx !== -1) {
      const task = pending.splice(freeIdx, 1)[0];
      await moveDoc(task.docData, task.fromCode, task.targetCode);
      movedCount += 1;
    } else {
      // Break cycle if any exists using temporary code
      const cycleTask = pending[0];
      tempCounter += 1;
      const tmpCode = `TMP-RE-${Date.now()}-${tempCounter}`;
      await moveDoc(cycleTask.docData, cycleTask.fromCode, tmpCode);
      cycleTask.fromCode = tmpCode;
      cycleTask.docData.plantIdCode = tmpCode;
    }
  }

  return { movedCount, totalCount: sorted.length };
}

export async function addGrowthUpdateInFirestore(
  plantIdCode: string,
  input: {
    dayLabel: string;
    updateDate: string;
    title: string;
    description: string;
    photo: string;
  },
  authorUid: string
): Promise<void> {
  const code = plantIdCode.trim().toUpperCase();
  const updateId = `upd-${Date.now()}`;
  const path = `plantJourneys/${code}/growthUpdates/${updateId}`;
  try {
    await setDoc(doc(db, 'plantJourneys', code, 'growthUpdates', updateId), {
      id: updateId,
      plantRecordCode: code,
      dayLabel: (input.dayLabel.trim() || 'Pembaruan').slice(0, 40),
      updateDate: input.updateDate.slice(0, 40),
      photo: (input.photo || '').slice(0, 220000),
      title: input.title.trim().slice(0, 140),
      description: input.description.trim().slice(0, 600),
      status: 'Published',
      authorUid,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeGrowthUpdates(
  plantIdCode: string,
  onData: (updates: GrowthUpdate[]) => void
): () => void {
  const code = plantIdCode.trim().toUpperCase();
  const path = `plantJourneys/${code}/growthUpdates`;
  const q = query(
    collection(db, 'plantJourneys', code, 'growthUpdates'),
    where('status', '==', 'Published')
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: GrowthUpdate[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: String(data.id || d.id),
          plantRecordId: `rec-${code.toLowerCase()}`,
          dayLabel: String(data.dayLabel || ''),
          updateDate: String(data.updateDate || ''),
          photo: String(data.photo || ''),
          title: String(data.title || ''),
          description: String(data.description || ''),
          createdAt: timestampToIso(data.createdAt),
        };
      });
      list.sort((a, b) => a.updateDate.localeCompare(b.updateDate));
      onData(list);
    },
    (error) => {
      const codeStr =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code || '')
          : '';
      if (codeStr === 'permission-denied' || codeStr === 'not-found') {
        onData([]);
        return;
      }
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

/* ============================
   GREEN ACTION EVENTS & SPECIES FIRESTORE CRUD
   ============================ */

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export async function createEventInFirestore(
  input: {
    eventName: string;
    eventDate: string;
    eventLocation: string;
    description: string;
    fullStory?: string;
    status: EventStatus;
    treesPlantedTarget: number;
    volunteerCount: number;
    coverImage?: string;
  },
  existingEvents: EventItem[]
): Promise<void> {
  const id = `evt-${Date.now()}`;
  const baseSlug = slugify(input.eventName) || id;
  const uniqueSlug = existingEvents.some((e) => e.slug === baseSlug)
    ? `${baseSlug}-${Date.now().toString().slice(-4)}`
    : baseSlug;

  try {
    await setDoc(doc(db, 'events', id), {
      id,
      slug: uniqueSlug.slice(0, 120),
      eventName: input.eventName.trim().slice(0, 160),
      eventDate: input.eventDate.trim().slice(0, 60),
      eventLocation: input.eventLocation.trim().slice(0, 200),
      description: input.description.trim().slice(0, 600),
      fullStory: (input.fullStory || input.description).trim().slice(0, 1600),
      coverImage: (input.coverImage || MEDIA_ASSETS.aboutCommunity).slice(0, 220000),
      registrationUrl: VOLUNTEER_FORM_URL,
      status: input.status,
      treesPlantedTarget: Number(input.treesPlantedTarget) || 0,
      volunteerCount: Number(input.volunteerCount) || 0,
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `events/${id}`);
  }
}

export async function updateEventInFirestore(
  existingEvent: EventItem,
  updates: Partial<Omit<EventItem, 'id' | 'slug' | 'createdAt'>>
): Promise<void> {
  const merged = { ...existingEvent, ...updates };
  try {
    await setDoc(doc(db, 'events', existingEvent.id), {
      id: merged.id,
      slug: merged.slug.slice(0, 120),
      eventName: merged.eventName.trim().slice(0, 160),
      eventDate: merged.eventDate.trim().slice(0, 60),
      eventLocation: merged.eventLocation.trim().slice(0, 200),
      description: merged.description.trim().slice(0, 600),
      fullStory: merged.fullStory.trim().slice(0, 1600),
      coverImage: merged.coverImage.slice(0, 220000),
      registrationUrl: merged.registrationUrl.slice(0, 400),
      status: merged.status,
      treesPlantedTarget: Number(merged.treesPlantedTarget) || 0,
      volunteerCount: Number(merged.volunteerCount) || 0,
      createdAt: merged.createdAt,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `events/${existingEvent.id}`);
  }
}

export async function deleteEventInFirestore(eventId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'events', eventId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `events/${eventId}`);
  }
}

export async function createPlantSpeciesInFirestore(
  input: {
    plantName: string;
    scientificName: string;
    category: string;
    overview: string;
    mainImage?: string;
    habitat: string;
    watering: string;
    sunlight: string;
  },
  existingCount: number
): Promise<void> {
  const id = `plant-${Date.now()}`;
  const nextNum = String(existingCount + 1).padStart(3, '0');
  try {
    await setDoc(doc(db, 'plants', id), {
      id,
      plantCode: `PL-${nextNum}`,
      plantName: input.plantName.trim().slice(0, 100),
      scientificName: input.scientificName.trim().slice(0, 140),
      category: (input.category.trim() || 'Pohon Peneduh & Konservasi').slice(0, 100),
      mainImage: (input.mainImage || MEDIA_ASSETS.gaharuMain).slice(0, 220000),
      overview: input.overview.trim().slice(0, 1200),
      characteristics: {
        treeType: 'Pohon berkayu peneduh dan konservasi lahan',
        leafShape: 'Daun hijau rimbun beradaptasi dengan iklim tropis',
        distinctiveTrait: 'Tajuk peneduh alami dan akar penahan erosi',
        habitat: input.habitat.trim() || 'Dataran rendah hingga perbukitan tropis',
      },
      benefits: [
        'Menyerap karbon dioksida dan memperbaiki kualitas udara sekitar.',
        'Menjaga kelembapan tanah serta menjadi habitat satwa lokal.',
      ],
      careGuide: {
        watering:
          input.watering.trim() ||
          'Siram rutin 2–3 kali seminggu pada 6 bulan awal.',
        sunlight:
          input.sunlight.trim() || 'Sinar matahari penuh minimal 6 jam per hari.',
        soil: 'Tanah gembur dengan kompos organik dan drainase baik.',
        maintenance:
          'Lakukan pemantauan rutin dan bersihkan gulma di sekitar batang.',
        growthNotes: 'Tercatat berkala melalui fitur My Plant Growth.',
      },
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `plants/${id}`);
  }
}

export async function saveIntegrationSettingsInFirestore(
  settings: IntegrationSettings
): Promise<void> {
  try {
    await setDoc(doc(db, 'settings', 'gform'), {
      sheetUrl: settings.sheetUrl.trim().slice(0, 500),
      defaultPlantId: settings.defaultPlantId.slice(0, 80),
      defaultEventId: settings.defaultEventId.slice(0, 80),
      defaultPlantingDate: settings.defaultPlantingDate.trim().slice(0, 60),
      defaultLocation: settings.defaultLocation.trim().slice(0, 200),
      defaultTemplateId: settings.defaultTemplateId,
      autoSyncEnabled: Boolean(settings.autoSyncEnabled),
      lastSyncedAt: settings.lastSyncedAt.slice(0, 60),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'settings/gform');
  }
}

/* ============================
   BACKEND GOOGLE SHEET / WEBHOOK API CALLS
   ============================ */

export async function fetchGoogleSheetRows(
  sheetUrl: string,
  idToken: string
): Promise<{
  headers: string[];
  detectedPhotoHeaders: string[];
  rows: FormSubmissionRow[];
}> {
  const res = await fetch(
    `/api/google-sheet?sheetUrl=${encodeURIComponent(sheetUrl)}`,
    {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    }
  );
  const rawText = await res.text();
  let data: {
    headers?: string[];
    detectedPhotoHeaders?: string[];
    rows?: FormSubmissionRow[];
    error?: string;
  } = {};
  try {
    data = JSON.parse(rawText);
  } catch {
    throw new Error(
      res.ok
        ? 'Respons server Google Sheet tidak valid.'
        : 'Endpoint /api/google-sheet belum aktif di server ini.'
    );
  }
  if (!res.ok) {
    throw new Error(data.error || 'Gagal membaca Google Sheet.');
  }
  return {
    headers: data.headers || [],
    detectedPhotoHeaders: data.detectedPhotoHeaders || [],
    rows: data.rows || [],
  };
}

export async function fetchWebhookInbox(
  idToken: string
): Promise<FormSubmissionRow[]> {
  const res = await fetch('/api/gform-inbox', {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });
  if (!res.ok) return [];
  const data = (await res.json()) as { items?: FormSubmissionRow[] };
  return data.items || [];
}

export async function ackWebhookInbox(
  fingerprints: string[],
  idToken: string
): Promise<void> {
  if (fingerprints.length === 0) return;
  await fetch('/api/gform-inbox/ack', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({ fingerprints }),
  });
}

export async function fetchWebhookConfig(
  idToken: string
): Promise<{ webhookUrl: string; webhookSecret: string } | null> {
  const res = await fetch('/api/webhook-config', {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });
  if (!res.ok) return null;
  return (await res.json()) as { webhookUrl: string; webhookSecret: string };
}

export interface QrOriginCheckResult {
  reachable: boolean;
  status: number;
  state:
    | 'ok'
    | 'not-found'
    | 'auth-required'
    | 'redirect'
    | 'unexpected-html'
    | 'http-error'
    | 'network-error';
  testUrl: string;
}

export async function checkQrOriginStatus(
  originUrl: string,
  idToken: string
): Promise<QrOriginCheckResult> {
  const res = await fetch(
    `/api/check-qr-origin?origin=${encodeURIComponent(originUrl)}`,
    {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    }
  );
  if (!res.ok) {
    const errData = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(errData.error || 'Gagal memeriksa status domain QR.');
  }
  return (await res.json()) as QrOriginCheckResult;
}
