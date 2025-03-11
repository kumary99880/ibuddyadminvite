import React from 'react'

export default function TableHead({children,className}) {
  return (
    <th className={'border-b dark:border-slate-400 border-b-slate-200 font-medium p-4 pl-8 pb-3 text-slate-600 dark:text-slate-200 text-left text-sm '+className}>{children}</th>
  )
}
