// src/components/TaskChart.tsx
"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import type { Todo } from "@/types/todo";

const TaskChart = () => {
  const todos = useSelector<RootState, Todo[]>((state) => state.todos.todos);

  const completed = todos.filter((t) => t.completed).length;
  const remaining = todos.length - completed;
  const total = todos.length;

  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

  const data = [
    { name: "Completed", value: completed },
    { name: "Pending", value: remaining },
  ];

  // 颜色可以保持你原来的，也可以更克制一点
  const COLORS = ["#10b981", "#fb923c"];

  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={62}
            outerRadius={82}
            stroke="transparent"
            paddingAngle={2}
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>

          <Tooltip />

          {/* center percentage */}
          <text
            x="50%"
            y="48%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-slate-900"
            style={{ fontSize: 28, fontWeight: 700 }}
          >
            {pct}%
          </text>
          <text
            x="50%"
            y="60%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-slate-500"
            style={{ fontSize: 12, fontWeight: 500 }}
          >
            completed
          </text>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TaskChart;
