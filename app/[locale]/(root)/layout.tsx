import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: "App Root",
  description: "Root Group",
};

const layout = ({ children }:{ children: React.ReactNode }) => {
  return (
    <div style={{margin:'3rem'}}>
        {children}
    </div>
  )
}

export default layout