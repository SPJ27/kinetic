'use client'
import React from 'react'
import Redeploy from '../redeploy-project'

const EnvTextArea = ({ projectId }: { projectId: string }) => {
    const [env, setEnv] = React.useState('')
    return (
        <div>
            <textarea placeholder={'KEY=value\nDATABASE_URL=...'}
                className="w-full rounded-xs border border-neutral-200/60 bg-white px-4 py-3 text-xs text-neutral-600 font-mono focus:outline-none"
                value={env}
                onChange={(e) => setEnv(e.target.value)}
            ></textarea>
            <Redeploy projectId={''} env={env} />
        </div>
    )
}

export default EnvTextArea