import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export const useTasks = () => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchTasks = async () => {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) console.error(error)
    else setTasks(data)

    setLoading(false)
  }

  const addTask = async (title) => {
    const { error } = await supabase
      .from('tasks')
      .insert([{ title }])

    if (error) console.error(error)
  }

  const toggleTask = async (id, completed) => {
    const { error } = await supabase
      .from('tasks')
      .update({ completed: !completed })
      .eq('id', id)

    if (error) console.error(error)
  }

  const deleteTask = async (id) => {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id)

    if (error) console.error(error)
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  useEffect(() => {
    const channel = supabase
      .channel('tasks-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tasks' },
        fetchTasks
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  return { tasks, loading, addTask, toggleTask, deleteTask }
}