import { Component } from 'react';
import NotesForm from './components/NotesForm';
import NotesList from './components/NotesList';
import { notesApi } from './services/api';
import type { Note } from './types';
import './App.css';

interface AppState {
  notes: Note[];
  isLoading: boolean;
  error: string | null;
}

/** Главный компонент приложения для управления заметками с CRUD операциями через HTTP-запросы. */
class App extends Component<object, AppState> {
  constructor(props: object) {
    super(props);
    this.state = {
      notes: [],
      isLoading: false,
      error: null,
    };
  }

  componentDidMount() {
    this.loadNotes();
  }

  loadNotes = async () => {
    this.setState({ isLoading: true, error: null });
    try {
      const notes = await notesApi.getNotes();
      this.setState({ notes, isLoading: false });
    } catch (error) {
      this.setState({
        error: error instanceof Error ? error.message : 'Произошла ошибка',
        isLoading: false,
      });
    }
  };

  handleAdd = async (content: string) => {
    this.setState({ isLoading: true, error: null });
    try {
      await notesApi.addNote(content);
      await this.loadNotes();
    } catch (error) {
      this.setState({
        error: error instanceof Error ? error.message : 'Ошибка при добавлении заметки',
        isLoading: false,
      });
    }
  };

  handleDelete = async (id: number) => {
    this.setState({ isLoading: true, error: null });
    try {
      await notesApi.deleteNote(id);
      await this.loadNotes();
    } catch (error) {
      this.setState({
        error: error instanceof Error ? error.message : 'Ошибка при удалении заметки',
        isLoading: false,
      });
    }
  };

  render() {
    const { notes, isLoading, error } = this.state;

    return (
      <div className="app">
        <div className="container">
          <div className="header">
            <h1 className="header-title">Notes</h1>
            <button
              className="header-refresh"
              onClick={this.loadNotes}
              disabled={isLoading}
              title="Обновить"
            >
              ↻
            </button>
          </div>

          {error && (
            <div className="error-message">
              {error}
              <button className="error-close" onClick={() => this.setState({ error: null })}>
                ✕
              </button>
            </div>
          )}

          {isLoading && <div className="loading">Загрузка...</div>}

          <NotesList notes={notes} onDelete={this.handleDelete} isLoading={isLoading} />

          <NotesForm onAdd={this.handleAdd} isLoading={isLoading} />
        </div>
      </div>
    );
  }
}

export default App;
