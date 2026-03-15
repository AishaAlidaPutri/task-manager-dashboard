"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

type Task = {
  id:number
  text:string
  done:boolean
  priority:string
}

export default function Home(){

  const [tasks,setTasks]=useState<Task[]>([])
  const [input,setInput]=useState("")
  const [priority,setPriority]=useState("Low")
  const [filter,setFilter]=useState("All")

  useEffect(()=>{
    const saved=localStorage.getItem("tasks")
    if(saved){
      setTasks(JSON.parse(saved))
    }
  },[])

  useEffect(()=>{
    localStorage.setItem("tasks",JSON.stringify(tasks))
  },[tasks])

  const addTask=()=>{
    if(!input) return

    const newTask={
      id:Date.now(),
      text:input,
      done:false,
      priority
    }

    setTasks([...tasks,newTask])
    setInput("")
  }

  const toggleTask=(id:number)=>{
    setTasks(tasks.map(t=>
      t.id===id ? {...t,done:!t.done}:t
    ))
  }

  const deleteTask=(id:number)=>{
    setTasks(tasks.filter(t=>t.id!==id))
  }

  const total=tasks.length
  const completed=tasks.filter(t=>t.done).length
  const progress = total ? Math.round((completed/total)*100) : 0

  const filteredTasks = tasks.filter(t=>{
    if(filter==="Completed") return t.done
    if(filter==="Pending") return !t.done
    return true
  })

  const priorityColor=(p:string)=>{
    if(p==="High") return "text-red-500"
    if(p==="Medium") return "text-yellow-500"
    return "text-green-500"
  }

  return(

    <main className="p-10 max-w-2xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        Task Manager Dashboard
      </h1>

      {/* Progress */}

      <div className="mb-6">

        <p className="mb-2">Progress {progress}%</p>

        <div className="w-full bg-gray-200 h-3 rounded">

          <div
            className="bg-purple-500 h-3 rounded"
            style={{width:`${progress}%`}}
          />

        </div>

      </div>

      {/* Input */}

      <div className="flex gap-2 mb-6">

        <Input
          placeholder="Tambah task..."
          value={input}
          onChange={(e)=>setInput(e.target.value)}
        />

        <select
          className="border px-2"
          value={priority}
          onChange={(e)=>setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <Button onClick={addTask}>
          Add
        </Button>

      </div>

      {/* Filter */}

      <div className="flex gap-2 mb-6">

        <Button onClick={()=>setFilter("All")}>
          All
        </Button>

        <Button onClick={()=>setFilter("Pending")}>
          Pending
        </Button>

        <Button onClick={()=>setFilter("Completed")}>
          Completed
        </Button>

      </div>

      {/* Task List */}

      <div className="space-y-3">

        {filteredTasks.length===0 && (
          <p className="text-gray-500">
            No tasks yet
          </p>
        )}

        {filteredTasks.map(task=>(

          <Card key={task.id}>

            <CardContent className="flex justify-between items-center p-4">

              <div
                onClick={()=>toggleTask(task.id)}
                className="cursor-pointer"
              >

                <p className={task.done?"line-through":""}>
                  {task.text}
                </p>

                <p className={priorityColor(task.priority)}>
                  {task.priority}
                </p>

              </div>

              <Button
                variant="destructive"
                onClick={()=>deleteTask(task.id)}
              >
                Delete
              </Button>

            </CardContent>

          </Card>

        ))}

      </div>

    </main>
  )
}