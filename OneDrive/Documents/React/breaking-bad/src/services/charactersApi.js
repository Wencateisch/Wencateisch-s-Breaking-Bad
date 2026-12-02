import axios from 'axios';
import { characters as bundledCharacters } from '../data/characters';

// Optional live endpoint. When REACT_APP_API_BASE_URL is set, the app boots
// instantly from the bundled encyclopedia and refreshes in the background
// from `{base}/characters` if that endpoint answers with character records.
const BASE_URL = (process.env.REACT_APP_API_BASE_URL || '').replace(/\/+$/, '');
const API_KEY = process.env.REACT_APP_API_KEY || '';
const REQUEST_TIMEOUT = 8000;

const str = (value) => (typeof value === 'string' ? value.trim() : '');

const toArray = (value) => {
  if (Array.isArray(value)) return value.filter(Boolean).map(String);
  if (typeof value === 'string' && value.trim()) {
    return value
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);
  }
  return [];
};

const normalizeStatus = (value) => {
  const status = str(value).toLowerCase();
  if (status.includes('deceased') || status.includes('dead')) return 'Deceased';
  if (status.includes('alive')) return 'Alive';
  return 'Unknown';
};

const normalizeCharacter = (raw, index) => {
  if (!raw || typeof raw !== 'object') return null;

  const name = str(raw.name || raw.fullName || raw.title);
  if (!name) return null;

  const rawId = raw.char_id ?? raw.id ?? raw.slug ?? index;
  const id = Number.isFinite(Number(rawId)) ? Number(rawId) : index;

  return {
    id,
    char_id: id,
    name,
    nickname: str(raw.nickname) || name,
    portrayed: str(raw.portrayed || raw.actor || raw.portrayed_by),
    status: normalizeStatus(raw.status),
    birthday: str(raw.birthday),
    occupation: toArray(raw.occupation),
    category: str(raw.category) || 'Character',
    betterCallSaul: Boolean(raw.better_call_saul || raw.betterCallSaul),
    img: str(raw.img || raw.image || raw.image_url || raw.photo),
    description: str(raw.description || raw.summary || raw.bio),
  };
};

// Merge remote records with the bundled encyclopedia so that a partial API
// response still produces complete cards (descriptions, categories, images).
const mergeWithBundled = (remote) => {
  const bundledByName = new Map(
    bundledCharacters.map((character) => [character.name.toLowerCase(), character])
  );

  const merged = remote.map((character) => {
    const local = bundledByName.get(character.name.toLowerCase());
    if (!local) return character;
    return {
      ...local,
      ...character,
      img: character.img || local.img,
      description: character.description || local.description,
      nickname: character.nickname || local.nickname,
      portrayed: character.portrayed || local.portrayed,
      occupation:
        character.occupation.length > 0 ? character.occupation : local.occupation,
      birthday: character.birthday || local.birthday,
      betterCallSaul: character.betterCallSaul || local.betterCallSaul,
    };
  });

  // Keep bundled characters the API did not mention.
  const remoteNames = new Set(merged.map((character) => character.name.toLowerCase()));
  const untouched = bundledCharacters.filter(
    (character) => !remoteNames.has(character.name.toLowerCase())
  );

  return [...merged, ...untouched];
};

export const getInitialCharacters = () => bundledCharacters;

export const fetchCharacters = async () => {
  if (!BASE_URL) return null;

  try {
    const response = await axios.get(`${BASE_URL}/characters`, {
      timeout: REQUEST_TIMEOUT,
      headers: API_KEY ? { 'x-api-key': API_KEY } : {},
    });

    const payload = response.data;
    const list = Array.isArray(payload)
      ? payload
      : Array.isArray(payload?.characters)
        ? payload.characters
        : Array.isArray(payload?.data)
          ? payload.data
          : [];

    const normalized = list
      .map((item, index) => normalizeCharacter(item, index))
      .filter(Boolean);

    return normalized.length > 0 ? mergeWithBundled(normalized) : null;
  } catch (error) {
    // A dead or unconfigured endpoint should never block the UI.
    if (process.env.NODE_ENV === 'development') {
      console.info(
        '[characters] Live API unavailable, using the bundled encyclopedia.',
        error.message
      );
    }
    return null;
  }
};

export const hasLiveApi = Boolean(BASE_URL);
