import { useState } from 'react'
import { session } from './api'
import EnhancedApp from './EnhancedApp'
import LoginPage from './LoginPage'
import AccessPage from './AccessPage'
export default function GateApp(){const [signed,setSigned]=useState(session.authenticated());const query=new URLSearchParams(window.location.search);const player=query.get('portal')==='player';if(!signed)return <LoginPage player={player} onDone={()=>setSigned(true)}/>;return query.get('page')==='accounts'?<AccessPage/>:<EnhancedApp/>}
