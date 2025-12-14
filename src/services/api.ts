import type { Note, NoteRequest } from '../types';

const API_URL = 'http://localhost:7070/notes';

export const notesApi = {
  /** Загружает список всех заметок. */
  async getNotes(): Promise<Note[]> {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Ошибка при загрузке заметок');
    }
    return response.json();
  },

  /** Добавляет новую заметку. */
  async addNote(content: string): Promise<Note> {
    const noteRequest: NoteRequest = {
      id: 0,
      content,
    };

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(noteRequest),
    });

    if (!response.ok) {
      throw new Error('Ошибка при добавлении заметки');
    }

    return response.json();
  },

  /** Удаляет заметку по ID. */
  async deleteNote(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Ошибка при удалении заметки');
    }
  },
};
