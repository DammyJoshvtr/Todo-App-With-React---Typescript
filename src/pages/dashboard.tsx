import React, { useState } from 'react'
import { Trash2 } from 'lucide-react'

type Task = {
  inputTask: string
  inputDate: string
}

const Dashboard = () => {
  const [inputTask, setTask] = useState<string>('')
  const [inputDate, setDate] = useState<string>('')
  const [taskList, setTaskList] = useState<Task[]>([])

  const handleAddTask = () => {
    if (!inputTask) return
    setTaskList([...taskList, { inputTask, inputDate }])
    setTask('')
    setDate('')
  }

  const handleDeleteTask = (indexToRemove: number) => {
    setTaskList(taskList.filter((_, index) => index !== indexToRemove))
  }


  return (
    <section className='p-4 flex justify-center items-center flex-col'>
      <div>
        <div className='space-x-2'>
          <input
            placeholder='Input Task'
            type='text'
            value={inputTask}
            onChange={(event) => setTask(event.target.value)}
            className='border-2 p-2'
          />

          <input
            type='date'
            value={inputDate}
            onChange={(event) => setDate(event.target.value)}
            className='border-2 p-2'
          />

          <button
            className='bg-green-500 border-2 p-2'
            onClick={handleAddTask}
          >
            Add
          </button>
        </div>

        <div className='mt-4 w-full border border-black-500 p-2'>
          <h2 className='text-2xl font-bold mb-4 text-center'>Task List</h2>
            <ul className='list-disc list-inside'>
              {taskList.length > 0 ? (
                taskList.map((task, index) => (
                  <li key={index} className='mb-2 flex justify-between'>
                    <span>
                      {task.inputTask}
                    </span>
                    <span>
                      {task.inputDate || 'No date'}
                    </span>
                    <Trash2 color='red' size={15} onClick={() => handleDeleteTask(index)}/>
                  </li>
                ))
              ) : (
                <div>
                  <h2 className='text-gray-500 text-center'>No Items Added Yet!</h2>
                </div>
              )}
            </ul>
        </div>
      </div>
    </section>
  )
}

export default Dashboard
