import { useState, useEffect, useCallback } from 'react';
import firestore from '@react-native-firebase/firestore';

export type Priority = 'low' | 'medium' | 'high';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
  updatedAt?: number;
  priority: Priority;
  dueDate?: number;
}

export function useTodos(userId: string | null) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  useEffect(() => {
    if (!userId) {
      setTodos([]);
      setLoading(false);
      return;
    }

    if (refreshKey > 0) setRefreshing(true);

    const unsubscribe = firestore()
      .collection('users')
      .doc(userId)
      .collection('todos')
      .orderBy('createdAt', 'desc')
      .onSnapshot(
        (snap) => {
          const data: Todo[] = snap.docs.map((doc) => ({
            id: doc.id,
            priority: 'medium',
            ...(doc.data() as Omit<Todo, 'id'>),
          }));
          setTodos(data);
          setLoading(false);
          setRefreshing(false);
        },
        (error) => {
          console.error('Firestore error:', error);
          setLoading(false);
          setRefreshing(false);
        }
      );

    return unsubscribe;
  }, [userId, refreshKey]);

  const addTodo = async (text: string, priority: Priority = 'medium', dueDate?: number) => {
    if (!userId || !text.trim()) return;
    await firestore()
      .collection('users')
      .doc(userId)
      .collection('todos')
      .add({
        text: text.trim(),
        completed: false,
        createdAt: Date.now(),
        priority,
        ...(dueDate ? { dueDate } : {}),
      });
  };

  const updateTodo = async (
    id: string,
    updates: Partial<Pick<Todo, 'text' | 'priority' | 'dueDate' | 'completed'>>
  ) => {
    if (!userId) return;
    await firestore()
      .collection('users').doc(userId)
      .collection('todos').doc(id)
      .update({ ...updates, updatedAt: Date.now() });
  };

  const toggleTodo = (id: string, completed: boolean) =>
    updateTodo(id, { completed: !completed });

  const deleteTodo = async (id: string) => {
    if (!userId) return;
    await firestore()
      .collection('users').doc(userId)
      .collection('todos').doc(id)
      .delete();
  };

  return { todos, loading, refreshing, refresh, addTodo, updateTodo, toggleTodo, deleteTodo };
}
