import React, { forwardRef } from 'react'

const GlobalContainer = forwardRef((props, ref) => {
    const {children, className} = props;
  return (
    <div ref={ref} className={`md:px-20 px-5 ${className}`}>{children}</div>
  )
})

export default GlobalContainer