'use client';
import React, {useMemo} from 'react';
import { loadAgreement } from '@/lib/templates/agreements';
import ReactMarkdown from 'react-markdown';

export default function CremationAgreement({ templateKey, variables }:{ templateKey?: string; variables: Record<string, any>; }){
  const md = useMemo(()=>{
    const raw = loadAgreement(templateKey);
    return raw.replace(/\{\{(\w+)\}\}/g, (_,k)=> String(variables[k] ?? ''));
  },[templateKey, variables]);
  return <div className="prose max-w-none bg-white p-4 rounded border"><ReactMarkdown>{md}</ReactMarkdown></div>;
}
