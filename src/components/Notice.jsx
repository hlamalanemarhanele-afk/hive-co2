import React from 'react';
import { Settings2 } from 'lucide-react';
export default function Notice({title='Integration preview',children}) {
 return <div className="integration-note"><Settings2 size={18}/><div><strong>{title}</strong><p>{children}</p></div></div>;
}