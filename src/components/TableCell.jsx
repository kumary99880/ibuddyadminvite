import React from 'react'

export default function TableCell({children,className}) {
  return (
    <td className={'border-b border-slate-100 dark:border-slate-700 p-4 pl-8 text-slate-500 dark:text-slate-400 text-sm '+className}>
        {children}
    </td>
  )
}
