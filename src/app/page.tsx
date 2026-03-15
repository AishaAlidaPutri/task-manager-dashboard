"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

type Task={
  id:number
  text:string
  done:boolean
}

export default function Home(){

  const [tasks,setTasks]=useState<Task[]>([])
  const [input,setInput]=useState("")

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

    setTasks([
      ...tasks,
      {id:Date.now(),text:input,done:false}
    ])

    setInput("")
  }

  const toggleTask=(id:number)=>{
    setTasks(tasks.map(t=>
      t.id===id?{...t,done:!t.done}:t
    ))
  }

  const deleteTask=(id:number)=>{
    setTasks(tasks.filter(t=>t.id!==id))
  }

  return(

    <main className="p-10 max-w-xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        Task Manager
      </h1>

      <div className="flex gap-2 mb-6">

        <Input
          placeholder="Tambah task..."
          value={input}
          onChange={(e)=>setInput(e.target.value)}
        />

        <Button onClick={addTask}>
          Add
        </Button>

      </div>

      <div className="space-y-3">

        {tasks.map(task=>(

          <Card key={task.id}>

            <CardContent className="flex justify-between items-center p-4">

              <span
                onClick={()=>toggleTask(task.id)}
                className={
                  task.done
                  ? "line-through cursor-pointer"
                  : "cursor-pointer"
                }
              >
                {task.text}
              </span>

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