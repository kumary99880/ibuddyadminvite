import React from 'react'

export default function TableHead({children,className}) {
  return (
    <th className={'border-b  border-b-slate-200 font-medium p-4 pl-8 pb-3 text-slate-600  text-left text-sm '+className}>{children}</th>
  )
}
