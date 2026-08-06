// @ts-nocheck
import { useState } from 'react'
import MainApp from './MainApp'
import CompletePlayerPortal from './PlayerPortal'

export default function RootApp(){const [player,setPlayer]=useState(false);if(player)return <CompletePlayerPortal onBack={()=>setPlayer(false)}/>;return <div onClickCapture={e=>{const button=(e.target as HTMLElement).closest('button');if(button?.textContent?.includes('打手端')){e.preventDefault();e.stopPropagation();setPlayer(true)}}}><MainApp/></div>}
