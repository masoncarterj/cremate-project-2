'use client';
import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie } from 'recharts';

export default function Charts(){
  const [data,setData] = useState<any>({ countsByMonth:[], byStatus:[] });
  useEffect(()=>{ fetch('/api/analytics/summary').then(r=>r.json()).then(setData); },[]);
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white p-4 rounded border">
        <h3 className="font-semibold mb-2">Monthly Cases</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data.countsByMonth}><XAxis dataKey="ym"/><YAxis/><Tooltip/><Bar dataKey="count"/></BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white p-4 rounded border">
        <h3 className="font-semibold mb-2">By Status</h3>
        <ResponsiveContainer width="100%" height={260}>
          <PieChart><Pie dataKey="value" nameKey="name" data={data.byStatus.map((s:any)=>({name:s.status, value:s._count._all}))} outerRadius={100} label/></PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
