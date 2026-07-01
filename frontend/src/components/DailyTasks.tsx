import type { DailyTask } from "@/lib/types";

interface DailyTasksProps {
  tasks: DailyTask[];
}

export function DailyTasks({ tasks }: DailyTasksProps) {
  return (
    <div className="bg-white rounded-3xl p-5 card-shadow border-4 border-sun/60">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span className="text-2xl">⭐</span>
        今日任务
      </h2>
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-colors ${
              task.completed
                ? "bg-grass/15 border-grass/40"
                : "bg-sky/10 border-sky/30"
            }`}
          >
            <span className="text-3xl">{task.icon}</span>
            <div className="flex-1">
              <p className={`font-semibold ${task.completed ? "line-through text-foreground/50" : ""}`}>
                {task.title}
              </p>
              <div className="flex gap-1 mt-1">
                {Array.from({ length: task.target }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-4 h-4 rounded-full ${
                      i < task.current ? "bg-sun" : "bg-foreground/10"
                    }`}
                  />
                ))}
              </div>
            </div>
            <span className="text-2xl">{task.completed ? "✅" : "⏳"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
