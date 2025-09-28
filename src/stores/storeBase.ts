import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

import {
  create,
  search,
  remove,
  update,
  getLimited,
  getNext,
  getPrev
} from "@/services/crud";

// Tipi per le tracce
interface Organizer {
  id: string;
}

interface Src {
  Href: string;
  Option: string;
}

interface Img {
  Name: string;
  Path: string | null;
}

export interface TrackType {
  id?: string;
  Number: number;
  Organizer: Organizer;
  Author: string;
  Title: string;
  isFav: boolean;
  Src: Src;
  Img: Img;
}

interface PaginatedResponse {
  arrLimited: TrackType[];
  lastVisible: unknown;
  firstVisible: unknown;
}

export const useTrackStore = defineStore('trackStore', () => {
  const router = useRouter();

  const Track = ref<TrackType>({
    Number: 1,
    Organizer: { id: '666' },
    Author: '',
    Title: '',
    isFav: false,
    Src: { Href: '', Option: '' },
    Img: { Name: '', Path: null },
  });

  const Tracks = ref<TrackType[]>([]);
  const TracksLimit = ref<TrackType[]>([]);
  const nextTracks = ref<unknown>(null);
  const prevTracks = ref<unknown>(null);

  const numberOfTracks = () => Tracks.value.length;

  const createTrack = async (newTrack: TrackType) => {
    try {
      await create('Tracks', newTrack);
      Tracks.value.push(newTrack);
      alert('Well done! You have created this Track!');
      router.push('/dashboard');
    } catch (error) {
      throw error;
    }
  };

  const deleteTrack = async (thisTrack: TrackType) => {
    try {
      await remove('Tracks', thisTrack);
      Tracks.value = Tracks.value.filter((x) => x !== thisTrack);
      alert('Well done! You have deleted this Track!');
    } catch (error) {
      throw error;
    }
  };

  const updateTrack = async (id: string, editTrack: TrackType) => {
    try {
      await update('Tracks', id, editTrack);
      alert('Well done! You have edited this Track!');
    } catch (error) {
      throw error;
    }
  };

  const getTrack = async (id: string): Promise<TrackType | undefined> => {
    const found = Tracks.value.find((x) => x.id === id);
    return found ? JSON.parse(JSON.stringify(found)) : undefined;
  };

  const getAllTracks = async (attr: Record<string, any>) => {
    try {
      const response = await search("Tracks", attr);
      Tracks.value = response;
      console.log(Tracks.value, 'dati-TRACKS storati');
    } catch (error) {
      throw error;
    }
  };

  const getLimitedTracks = async (perPage: number, attr: Record<string, any>) => {
    try {
      const response: PaginatedResponse = await getLimited('Tracks', perPage, attr);
      nextTracks.value = response.lastVisible;
      prevTracks.value = response.firstVisible;
      TracksLimit.value = response.arrLimited;
    } catch (error) {
      throw error;
    }
  };

  const getNextTracks = async (perPage: number, attr: Record<string, any>, lastTrack: unknown) => {
    try {
      const response: PaginatedResponse = await getNext('Tracks', perPage, attr, lastTrack);
      nextTracks.value = response.lastVisible;
      prevTracks.value = response.firstVisible;
      TracksLimit.value = response.arrLimited;
    } catch (error) {
      throw error;
    }
  };

  const getPrevTracks = async (perPage: number, attr: Record<string, any>, prevTrack: unknown) => {
    try {
      const response: PaginatedResponse = await getPrev('Tracks', perPage, attr, prevTrack);
      nextTracks.value = response.lastVisible;
      prevTracks.value = response.firstVisible;
      TracksLimit.value = response.arrLimited;
    } catch (error) {
      throw error;
    }
  };

  return {
    Track,
    Tracks,
    TracksLimit,
    nextTracks,
    prevTracks,
    numberOfTracks,
    createTrack,
    deleteTrack,
    updateTrack,
    getTrack,
    getAllTracks,
    getLimitedTracks,
    getNextTracks,
    getPrevTracks,
  };
});
