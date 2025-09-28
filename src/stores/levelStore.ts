import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

import {
  create,
  search,
  remove,
  update
} from "@/services/crud.ts";

// Tipi di livelli

export interface levelType {
  id: string;
  name: string;
  status: boolean;
}

export const useLevelStore = defineStore('levelStore', () => {
  const router = useRouter();

  const level = ref<levelType>({
    id: '',
    name: '',
    status: true,
  });

  const levels = ref<levelType[]>([]);

  const numberOfLevels = () => levels.value.length;

  const createLevel = async (newLevel: levelType) => {
    try {
      await create('levels', newLevel);
      levels.value.push(newLevel);
      alert('Well done! You have created this levels!');
      router.push('/landing');
    } catch (error) {
      throw error;
    }
  };

  const deleteLevel = async (thisLevel: levelType) => {
    try {
        if (!thisLevel.id) {
            throw new Error("Cannot delete level without an ID.");
        }
      await remove('levels', thisLevel.id);
      levels.value = levels.value.filter((x) => x !== thisLevel);
      alert('Well done! You have deleted this level!');
    } catch (error) {
      throw error;
    }
  };

  const updateLevel = async (id: string, editLevel: levelType) => {
    try {
      await update('levels', id, editLevel);
      alert('Well done! You have edited this level!');
    } catch (error) {
      throw error;
    }
  };

  const getLevel = async (id: string): Promise<levelType | undefined> => {
    const found = levels.value.find((x) => x.id === id);
    return found ? JSON.parse(JSON.stringify(found)) : undefined;
  };

const getAllLevels = async () => {
  try {
    const response = await search<levelType>("levels", "name");
    levels.value = response;
    console.log(levels.value, 'dati-level storati');
  } catch (error) {
    throw error;
  }
};


  return {
    level,
    levels,
    numberOfLevels,
    createLevel,
    deleteLevel,
    updateLevel,
    getLevel,
    getAllLevels,
  };
});
